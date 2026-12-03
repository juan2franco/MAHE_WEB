from typing import List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from app.database import get_connection

app = FastAPI(title="MAHE - Gestión de Floristería API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ESTADOS_VALIDOS = {"PENDIENTE", "EN_PREPARACION", "ENTREGADO", "CANCELADO"}


class ItemPedidoIn(BaseModel):
    producto_id: int
    cantidad: int = Field(gt=0)


class PedidoCreateIn(BaseModel):
    cliente_id: int
    fecha_entrega: str
    franja_horaria: str | None = None
    direccion_entrega: str = Field(min_length=3)
    mensaje_dedicatoria: str | None = None
    items: List[ItemPedidoIn] = Field(min_length=1)


class EstadoPedidoIn(BaseModel):
    estado: str


class ReabastecerInsumoIn(BaseModel):
    cantidad: float = Field(gt=0)
    nuevo_costo_unitario: float | None = Field(default=None, gt=0)


@app.get("/health")
def health_check():
    try:
        conn = get_connection()
        with conn.cursor() as cursor:
            cursor.execute("SELECT 1 AS ok")
            result = cursor.fetchone()
        conn.close()
        return {"status": "ok", "db": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error de conexión a BD: {e}")


@app.get("/insumos")
def listar_insumos(solo_bajo_stock: bool = False):
    query = """
        SELECT id, nombre, categoria, unidad, stock_actual, stock_minimo, costo_unitario,
               (stock_actual <= stock_minimo) AS stock_bajo
        FROM insumos
    """
    if solo_bajo_stock:
        query += " WHERE stock_actual <= stock_minimo"
    query += " ORDER BY id ASC"

    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(query)
            return cursor.fetchall()
    finally:
        conn.close()


@app.get("/productos")
def listar_productos():
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                """
                SELECT id, nombre, descripcion, precio_venta, activo
                FROM productos
                WHERE activo = 1
                ORDER BY id ASC
                """
            )
            productos = cursor.fetchall()

            for prod in productos:
                cursor.execute(
                    """
                    SELECT i.id AS insumo_id, i.nombre, i.unidad, pi.cantidad_requerida
                    FROM producto_insumo pi
                    JOIN insumos i ON i.id = pi.insumo_id
                    WHERE pi.producto_id = %s
                    """,
                    (prod["id"],),
                )
                prod["receta"] = cursor.fetchall()

            return productos
    finally:
        conn.close()


@app.get("/pedidos")
def listar_pedidos():
    query = """
        SELECT p.id, c.nombre AS cliente, p.fecha_entrega, p.franja_horaria,
               p.direccion_entrega, p.estado, p.total
        FROM pedidos p
        JOIN clientes c ON c.id = p.cliente_id
        ORDER BY p.fecha_entrega ASC, p.id DESC
    """
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(query)
            return cursor.fetchall()
    finally:
        conn.close()


@app.post("/pedidos", status_code=201)
def crear_pedido(payload: PedidoCreateIn):
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute("SELECT id FROM clientes WHERE id = %s", (payload.cliente_id,))
            if not cursor.fetchone():
                raise HTTPException(status_code=404, detail="Cliente no encontrado")

            total_pedido = 0.0
            insumos_necesarios: dict[int, float] = {}
            detalles_preparados = []

            for item in payload.items:
                cursor.execute(
                    "SELECT id, nombre, precio_venta, activo FROM productos WHERE id = %s",
                    (item.producto_id,),
                )
                prod = cursor.fetchone()
                if not prod or not prod["activo"]:
                    raise HTTPException(
                        status_code=404,
                        detail=f"Producto {item.producto_id} no disponible",
                    )

                precio_unit = float(prod["precio_venta"])
                subtotal = precio_unit * item.cantidad
                total_pedido += subtotal
                detalles_preparados.append((item.producto_id, item.cantidad, precio_unit, subtotal))

                cursor.execute(
                    """
                    SELECT insumo_id, cantidad_requerida
                    FROM producto_insumo
                    WHERE producto_id = %s
                    """,
                    (item.producto_id,),
                )
                for receta in cursor.fetchall():
                    ins_id = receta["insumo_id"]
                    cant_req = float(receta["cantidad_requerida"]) * item.cantidad
                    insumos_necesarios[ins_id] = insumos_necesarios.get(ins_id, 0.0) + cant_req

            for ins_id, cant_req in insumos_necesarios.items():
                cursor.execute(
                    "SELECT nombre, stock_actual FROM insumos WHERE id = %s FOR UPDATE",
                    (ins_id,),
                )
                insumo = cursor.fetchone()
                if not insumo or float(insumo["stock_actual"]) < cant_req:
                    nombre_ins = insumo["nombre"] if insumo else f"ID {ins_id}"
                    raise HTTPException(
                        status_code=400,
                        detail=f"Stock insuficiente para '{nombre_ins}' (requerido: {cant_req})",
                    )

            cursor.execute(
                """
                INSERT INTO pedidos (
                    cliente_id, fecha_entrega, franja_horaria,
                    direccion_entrega, mensaje_dedicatoria, estado, total
                )
                VALUES (%s, %s, %s, %s, %s, 'PENDIENTE', %s)
                """,
                (
                    payload.cliente_id,
                    payload.fecha_entrega,
                    payload.franja_horaria,
                    payload.direccion_entrega,
                    payload.mensaje_dedicatoria,
                    total_pedido,
                ),
            )
            pedido_id = cursor.lastrowid

            for prod_id, cant, precio_unit, subtotal in detalles_preparados:
                cursor.execute(
                    """
                    INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario, subtotal)
                    VALUES (%s, %s, %s, %s, %s)
                    """,
                    (pedido_id, prod_id, cant, precio_unit, subtotal),
                )

            for ins_id, cant_req in insumos_necesarios.items():
                cursor.execute(
                    """
                    UPDATE insumos
                    SET stock_actual = stock_actual - %s
                    WHERE id = %s
                    """,
                    (cant_req, ins_id),
                )

        conn.commit()
        return {
            "mensaje": "Pedido creado e inventario actualizado",
            "pedido_id": pedido_id,
            "total": total_pedido,
        }
    except HTTPException:
        conn.rollback()
        raise
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=f"Error al crear pedido: {e}")
    finally:
        conn.close()


@app.patch("/pedidos/{pedido_id}/estado")
def actualizar_estado_pedido(pedido_id: int, payload: EstadoPedidoIn):
    nuevo_estado = payload.estado.upper()
    if nuevo_estado not in ESTADOS_VALIDOS:
        raise HTTPException(
            status_code=400,
            detail=f"Estado inválido. Use uno de: {sorted(ESTADOS_VALIDOS)}",
        )

    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                "SELECT id, estado FROM pedidos WHERE id = %s FOR UPDATE",
                (pedido_id,),
            )
            pedido = cursor.fetchone()
            if not pedido:
                raise HTTPException(status_code=404, detail="Pedido no encontrado")

            estado_actual = pedido["estado"]
            if estado_actual == nuevo_estado:
                return {
                    "mensaje": "El pedido ya tiene ese estado",
                    "pedido_id": pedido_id,
                    "estado": nuevo_estado,
                }

            if estado_actual == "ENTREGADO" and nuevo_estado == "CANCELADO":
                raise HTTPException(
                    status_code=400,
                    detail="No se puede cancelar un pedido ya marcado como ENTREGADO",
                )

            if nuevo_estado == "CANCELADO" and estado_actual != "CANCELADO":
                cursor.execute(
                    """
                    SELECT dp.cantidad, pi.insumo_id, pi.cantidad_requerida
                    FROM detalle_pedido dp
                    JOIN producto_insumo pi ON pi.producto_id = dp.producto_id
                    WHERE dp.pedido_id = %s
                    """,
                    (pedido_id,),
                )
                for row in cursor.fetchall():
                    devolver = float(row["cantidad"]) * float(row["cantidad_requerida"])
                    cursor.execute(
                        """
                        UPDATE insumos
                        SET stock_actual = stock_actual + %s
                        WHERE id = %s
                        """,
                        (devolver, row["insumo_id"]),
                    )

            cursor.execute(
                "UPDATE pedidos SET estado = %s WHERE id = %s",
                (nuevo_estado, pedido_id),
            )

        conn.commit()
        return {
            "mensaje": "Estado actualizado",
            "pedido_id": pedido_id,
            "estado_anterior": estado_actual,
            "estado_actual": nuevo_estado,
        }
    except HTTPException:
        conn.rollback()
        raise
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=f"Error al actualizar estado: {e}")
    finally:
        conn.close()


@app.post("/insumos/{insumo_id}/reabastecer")
def reabastecer_insumo(insumo_id: int, payload: ReabastecerInsumoIn):
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                "SELECT id, nombre, stock_actual, costo_unitario FROM insumos WHERE id = %s FOR UPDATE",
                (insumo_id,),
            )
            insumo = cursor.fetchone()
            if not insumo:
                raise HTTPException(status_code=404, detail="Insumo no encontrado")

            if payload.nuevo_costo_unitario is not None:
                cursor.execute(
                    """
                    UPDATE insumos
                    SET stock_actual = stock_actual + %s,
                        costo_unitario = %s
                    WHERE id = %s
                    """,
                    (payload.cantidad, payload.nuevo_costo_unitario, insumo_id),
                )
            else:
                cursor.execute(
                    """
                    UPDATE insumos
                    SET stock_actual = stock_actual + %s
                    WHERE id = %s
                    """,
                    (payload.cantidad, insumo_id),
                )

            cursor.execute(
                "SELECT id, nombre, stock_actual, costo_unitario FROM insumos WHERE id = %s",
                (insumo_id,),
            )
            actualizado = cursor.fetchone()

        conn.commit()
        return {"mensaje": "Insumo reabastecido", "insumo": actualizado}
    except HTTPException:
        conn.rollback()
        raise
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=f"Error al reabastecer insumo: {e}")
    finally:
        conn.close()