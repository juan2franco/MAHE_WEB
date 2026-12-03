CREATE DATABASE IF NOT EXISTS floristeria_ops
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE floristeria_ops;
INSERT INTO insumos (nombre, categoria, unidad, stock_actual, stock_minimo, costo_unitario) VALUES
('Rosa roja importada', 'flor', 'tallo', 120, 60, 2200),
('Girasol', 'flor', 'tallo', 18, 25, 2500), -- Stock bajo a propósito para probar alertas
('Eucalipto plateado', 'follaje', 'tallo', 45, 30, 1400),
('Papel kraft coreano', 'empaque', 'pliego', 12, 20, 1800), -- Stock bajo
('Cinta raso satinada', 'empaque', 'metro', 85, 40, 600),
('Base ceramica media', 'base', 'unidad', 15, 10, 9500);

INSERT INTO productos (nombre, descripcion, precio_venta, activo) VALUES
('Ramo Pasión 12 Rosas', 'Doce rosas rojas con eucalipto y envoltura elegante', 58000, TRUE),
('Arreglo Solar en Base', 'Girasoles, follaje y base de cerámica para mesa o regalo', 74000, TRUE),
('Ramo Mixto Primavera', 'Combinación de rosas, girasoles y detalles de temporada', 65000, TRUE);

INSERT INTO producto_insumo (producto_id, insumo_id, cantidad_requerida) VALUES
(1, 1, 12), (1, 3, 4), (1, 4, 2), (1, 5, 2),
(2, 2, 5), (2, 3, 3), (2, 6, 1), (2, 5, 1.5),
(3, 1, 6), (3, 2, 3), (3, 3, 3), (3, 4, 2);

INSERT INTO clientes (nombre, telefono, correo, notas) VALUES
('Camila Restrepo', '3004512290', 'camila.r@ejemplo.com', 'Prefiere entregas antes del mediodía'),
('Andrés Mejía', '3127894410', 'amejia@ejemplo.com', 'Cliente frecuente para aniversarios'),
('Valentina Toro', '3156001182', NULL, 'Solicita tarjeta impresa sin abreviaturas');

INSERT INTO pedidos (cliente_id, fecha_entrega, franja_horaria, direccion_entrega, mensaje_dedicatoria, estado, total) VALUES
(1, CURDATE(), 'Mañana', 'Av. Circunvalar #12-40, Apto 502', 'Feliz cumpleaños, siempre contigo.', 'EN_PREPARACION', 58000),
(2, CURDATE(), 'Tarde', 'Cra. 15 #8-22, Piso 3', 'Gracias por cada día compartido.', 'PENDIENTE', 74000),
(3, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'Mañana', 'Calle 20 #5-14', 'Muchos éxitos en tu nuevo ciclo.', 'PENDIENTE', 65000);

INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario, subtotal) VALUES
(1, 1, 1, 58000, 58000),
(2, 2, 1, 74000, 74000),
(3, 3, 1, 65000, 65000);