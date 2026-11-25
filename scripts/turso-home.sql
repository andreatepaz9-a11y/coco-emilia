-- Cambios para Turso: contenido del Home dentro de Páginas. Ejecutar ANTES de publicar el código.
ALTER TABLE "pages" ADD COLUMN "colecciones_etiqueta" TEXT DEFAULT 'Explora';
ALTER TABLE "pages" ADD COLUMN "colecciones_titulo" TEXT DEFAULT 'Nuestras';
ALTER TABLE "pages" ADD COLUMN "colecciones_titulo_cursiva" TEXT DEFAULT 'colecciones';
ALTER TABLE "pages" ADD COLUMN "colecciones_modo" TEXT DEFAULT 'categorias';
ALTER TABLE "pages" ADD COLUMN "novedades_mostrar" INTEGER DEFAULT true;
ALTER TABLE "pages" ADD COLUMN "novedades_etiqueta" TEXT DEFAULT 'Lo último';
ALTER TABLE "pages" ADD COLUMN "novedades_titulo" TEXT DEFAULT '';
ALTER TABLE "pages" ADD COLUMN "novedades_titulo_cursiva" TEXT DEFAULT 'Novedades';
ALTER TABLE "pages" ADD COLUMN "novedades_modo" TEXT DEFAULT 'ultimos';
ALTER TABLE "pages" ADD COLUMN "novedades_cantidad" numeric DEFAULT 3;
ALTER TABLE "pages" ADD COLUMN "historia_mostrar" INTEGER DEFAULT true;
ALTER TABLE "pages" ADD COLUMN "historia_etiqueta" TEXT DEFAULT 'Nuestra historia';
ALTER TABLE "pages" ADD COLUMN "historia_titulo" TEXT DEFAULT 'Así nació';
ALTER TABLE "pages" ADD COLUMN "historia_titulo_cursiva" TEXT DEFAULT 'Coco Emilia';
ALTER TABLE "pages" ADD COLUMN "historia_texto" TEXT DEFAULT 'Coco Emilia nació del amor por la moda y por esos pequeños detalles que nos hacen sentir bonitas. Quisimos reunir en un solo lugar piezas elegidas con cariño: ropa, joyería, bolsos, zapatos, pijamas y accesorios para el cabello.';
ALTER TABLE "pages" ADD COLUMN "historia_boton_texto" TEXT DEFAULT 'Escríbenos';
ALTER TABLE "pages" ADD COLUMN "historia_boton_enlace" TEXT DEFAULT '';
ALTER TABLE "pages" ADD COLUMN "historia_color_boton" TEXT DEFAULT 'borde';
ALTER TABLE "_pages_v" ADD COLUMN "version_colecciones_etiqueta" TEXT DEFAULT 'Explora';
ALTER TABLE "_pages_v" ADD COLUMN "version_colecciones_titulo" TEXT DEFAULT 'Nuestras';
ALTER TABLE "_pages_v" ADD COLUMN "version_colecciones_titulo_cursiva" TEXT DEFAULT 'colecciones';
ALTER TABLE "_pages_v" ADD COLUMN "version_colecciones_modo" TEXT DEFAULT 'categorias';
ALTER TABLE "_pages_v" ADD COLUMN "version_novedades_mostrar" INTEGER DEFAULT true;
ALTER TABLE "_pages_v" ADD COLUMN "version_novedades_etiqueta" TEXT DEFAULT 'Lo último';
ALTER TABLE "_pages_v" ADD COLUMN "version_novedades_titulo" TEXT DEFAULT '';
ALTER TABLE "_pages_v" ADD COLUMN "version_novedades_titulo_cursiva" TEXT DEFAULT 'Novedades';
ALTER TABLE "_pages_v" ADD COLUMN "version_novedades_modo" TEXT DEFAULT 'ultimos';
ALTER TABLE "_pages_v" ADD COLUMN "version_novedades_cantidad" numeric DEFAULT 3;
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_mostrar" INTEGER DEFAULT true;
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_etiqueta" TEXT DEFAULT 'Nuestra historia';
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_titulo" TEXT DEFAULT 'Así nació';
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_titulo_cursiva" TEXT DEFAULT 'Coco Emilia';
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_texto" TEXT DEFAULT 'Coco Emilia nació del amor por la moda y por esos pequeños detalles que nos hacen sentir bonitas. Quisimos reunir en un solo lugar piezas elegidas con cariño: ropa, joyería, bolsos, zapatos, pijamas y accesorios para el cabello.';
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_boton_texto" TEXT DEFAULT 'Escríbenos';
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_boton_enlace" TEXT DEFAULT '';
ALTER TABLE "_pages_v" ADD COLUMN "version_historia_color_boton" TEXT DEFAULT 'borde';
CREATE TABLE IF NOT EXISTS `pages_blocks_colecciones` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `pages_blocks_colecciones_order_idx` ON `pages_blocks_colecciones` (`_order`);
CREATE INDEX IF NOT EXISTS `pages_blocks_colecciones_parent_id_idx` ON `pages_blocks_colecciones` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `pages_blocks_colecciones_path_idx` ON `pages_blocks_colecciones` (`_path`);
CREATE TABLE IF NOT EXISTS `pages_blocks_novedades` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `pages_blocks_novedades_order_idx` ON `pages_blocks_novedades` (`_order`);
CREATE INDEX IF NOT EXISTS `pages_blocks_novedades_parent_id_idx` ON `pages_blocks_novedades` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `pages_blocks_novedades_path_idx` ON `pages_blocks_novedades` (`_path`);
CREATE TABLE IF NOT EXISTS `pages_blocks_historia` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `pages_blocks_historia_order_idx` ON `pages_blocks_historia` (`_order`);
CREATE INDEX IF NOT EXISTS `pages_blocks_historia_parent_id_idx` ON `pages_blocks_historia` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `pages_blocks_historia_path_idx` ON `pages_blocks_historia` (`_path`);
CREATE TABLE IF NOT EXISTS `pages_blocks_instagram` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `pages_blocks_instagram_order_idx` ON `pages_blocks_instagram` (`_order`);
CREATE INDEX IF NOT EXISTS `pages_blocks_instagram_parent_id_idx` ON `pages_blocks_instagram` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `pages_blocks_instagram_path_idx` ON `pages_blocks_instagram` (`_path`);
CREATE TABLE IF NOT EXISTS `pages_blocks_seccion_texto` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`etiqueta` text DEFAULT 'Nueva temporada',
	`titulo` text DEFAULT 'Piezas para',
	`titulo_cursiva` text DEFAULT 'estrenar',
	`texto` text DEFAULT 'Cuéntale a tus clientas qué hay de nuevo, una promoción o una colección especial.',
	`imagen_id` integer,
	`posicion_foto` text DEFAULT 'derecha',
	`fondo` text DEFAULT 'rosa',
	`boton_texto` text DEFAULT 'Ver más',
	`boton_enlace` text DEFAULT '#novedades',
	`color_boton` text DEFAULT 'verde',
	`block_name` text,
	FOREIGN KEY (`imagen_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `pages_blocks_seccion_texto_order_idx` ON `pages_blocks_seccion_texto` (`_order`);
CREATE INDEX IF NOT EXISTS `pages_blocks_seccion_texto_parent_id_idx` ON `pages_blocks_seccion_texto` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `pages_blocks_seccion_texto_path_idx` ON `pages_blocks_seccion_texto` (`_path`);
CREATE INDEX IF NOT EXISTS `pages_blocks_seccion_texto_imagen_idx` ON `pages_blocks_seccion_texto` (`imagen_id`);
CREATE TABLE IF NOT EXISTS `pages_colecciones_tarjetas` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`titulo` text,
	`etiqueta` text,
	`grupo` text DEFAULT 'Colecciones',
	`enlace` text,
	`imagen_id` integer,
	`fondo` text DEFAULT 'rosa',
	FOREIGN KEY (`imagen_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `pages_colecciones_tarjetas_order_idx` ON `pages_colecciones_tarjetas` (`_order`);
CREATE INDEX IF NOT EXISTS `pages_colecciones_tarjetas_parent_id_idx` ON `pages_colecciones_tarjetas` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `pages_colecciones_tarjetas_imagen_idx` ON `pages_colecciones_tarjetas` (`imagen_id`);
CREATE TABLE IF NOT EXISTS `_pages_v_blocks_colecciones` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` integer PRIMARY KEY NOT NULL,
	`_uuid` text,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `_pages_v`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_colecciones_order_idx` ON `_pages_v_blocks_colecciones` (`_order`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_colecciones_parent_id_idx` ON `_pages_v_blocks_colecciones` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_colecciones_path_idx` ON `_pages_v_blocks_colecciones` (`_path`);
CREATE TABLE IF NOT EXISTS `_pages_v_blocks_novedades` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` integer PRIMARY KEY NOT NULL,
	`_uuid` text,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `_pages_v`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_novedades_order_idx` ON `_pages_v_blocks_novedades` (`_order`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_novedades_parent_id_idx` ON `_pages_v_blocks_novedades` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_novedades_path_idx` ON `_pages_v_blocks_novedades` (`_path`);
CREATE TABLE IF NOT EXISTS `_pages_v_blocks_historia` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` integer PRIMARY KEY NOT NULL,
	`_uuid` text,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `_pages_v`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_historia_order_idx` ON `_pages_v_blocks_historia` (`_order`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_historia_parent_id_idx` ON `_pages_v_blocks_historia` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_historia_path_idx` ON `_pages_v_blocks_historia` (`_path`);
CREATE TABLE IF NOT EXISTS `_pages_v_blocks_instagram` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` integer PRIMARY KEY NOT NULL,
	`_uuid` text,
	`block_name` text,
	FOREIGN KEY (`_parent_id`) REFERENCES `_pages_v`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_instagram_order_idx` ON `_pages_v_blocks_instagram` (`_order`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_instagram_parent_id_idx` ON `_pages_v_blocks_instagram` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_instagram_path_idx` ON `_pages_v_blocks_instagram` (`_path`);
CREATE TABLE IF NOT EXISTS `_pages_v_blocks_seccion_texto` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`_path` text NOT NULL,
	`id` integer PRIMARY KEY NOT NULL,
	`etiqueta` text DEFAULT 'Nueva temporada',
	`titulo` text DEFAULT 'Piezas para',
	`titulo_cursiva` text DEFAULT 'estrenar',
	`texto` text DEFAULT 'Cuéntale a tus clientas qué hay de nuevo, una promoción o una colección especial.',
	`imagen_id` integer,
	`posicion_foto` text DEFAULT 'derecha',
	`fondo` text DEFAULT 'rosa',
	`boton_texto` text DEFAULT 'Ver más',
	`boton_enlace` text DEFAULT '#novedades',
	`color_boton` text DEFAULT 'verde',
	`_uuid` text,
	`block_name` text,
	FOREIGN KEY (`imagen_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`_parent_id`) REFERENCES `_pages_v`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_seccion_texto_order_idx` ON `_pages_v_blocks_seccion_texto` (`_order`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_seccion_texto_parent_id_idx` ON `_pages_v_blocks_seccion_texto` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_seccion_texto_path_idx` ON `_pages_v_blocks_seccion_texto` (`_path`);
CREATE INDEX IF NOT EXISTS `_pages_v_blocks_seccion_texto_imagen_idx` ON `_pages_v_blocks_seccion_texto` (`imagen_id`);
CREATE TABLE IF NOT EXISTS `_pages_v_version_colecciones_tarjetas` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`id` integer PRIMARY KEY NOT NULL,
	`titulo` text,
	`etiqueta` text,
	`grupo` text DEFAULT 'Colecciones',
	`enlace` text,
	`imagen_id` integer,
	`fondo` text DEFAULT 'rosa',
	`_uuid` text,
	FOREIGN KEY (`imagen_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`_parent_id`) REFERENCES `_pages_v`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `_pages_v_version_colecciones_tarjetas_order_idx` ON `_pages_v_version_colecciones_tarjetas` (`_order`);
CREATE INDEX IF NOT EXISTS `_pages_v_version_colecciones_tarjetas_parent_id_idx` ON `_pages_v_version_colecciones_tarjetas` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `_pages_v_version_colecciones_tarjetas_imagen_idx` ON `_pages_v_version_colecciones_tarjetas` (`imagen_id`);
ALTER TABLE "pages_rels" ADD COLUMN "products_id" INTEGER;
ALTER TABLE "_pages_v_rels" ADD COLUMN "products_id" INTEGER;
ALTER TABLE "pages" ADD COLUMN "colecciones_nombre_ropa" TEXT DEFAULT 'Ropa';
ALTER TABLE "_pages_v" ADD COLUMN "version_colecciones_nombre_ropa" TEXT DEFAULT 'Ropa';
ALTER TABLE "pages" ADD COLUMN "colecciones_nombre_kids" TEXT DEFAULT 'Kids';
ALTER TABLE "_pages_v" ADD COLUMN "version_colecciones_nombre_kids" TEXT DEFAULT 'Kids';
ALTER TABLE "pages" ADD COLUMN "colecciones_nombre_accesorios" TEXT DEFAULT 'Accesorios';
ALTER TABLE "_pages_v" ADD COLUMN "version_colecciones_nombre_accesorios" TEXT DEFAULT 'Accesorios';
ALTER TABLE "categories" ADD COLUMN "descripcion" TEXT;
ALTER TABLE "pages_colecciones_tarjetas" ADD COLUMN "texto" TEXT;
ALTER TABLE "_pages_v_version_colecciones_tarjetas" ADD COLUMN "texto" TEXT;

-- Portadas extra del hero
CREATE TABLE IF NOT EXISTS `pages_hero_slides` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`imagen_id` integer,
	`etiqueta` text,
	`titulo` text,
	`titulo_cursiva` text,
	`texto` text,
	`boton_texto` text,
	`boton_enlace` text,
	FOREIGN KEY (`imagen_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`_parent_id`) REFERENCES `pages`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `pages_hero_slides_order_idx` ON `pages_hero_slides` (`_order`);
CREATE INDEX IF NOT EXISTS `pages_hero_slides_parent_id_idx` ON `pages_hero_slides` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `pages_hero_slides_imagen_idx` ON `pages_hero_slides` (`imagen_id`);
CREATE TABLE IF NOT EXISTS `_pages_v_version_hero_slides` (
	`_order` integer NOT NULL,
	`_parent_id` integer NOT NULL,
	`id` integer PRIMARY KEY NOT NULL,
	`imagen_id` integer,
	`etiqueta` text,
	`titulo` text,
	`titulo_cursiva` text,
	`texto` text,
	`boton_texto` text,
	`boton_enlace` text,
	`_uuid` text,
	FOREIGN KEY (`imagen_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`_parent_id`) REFERENCES `_pages_v`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE INDEX IF NOT EXISTS `_pages_v_version_hero_slides_order_idx` ON `_pages_v_version_hero_slides` (`_order`);
CREATE INDEX IF NOT EXISTS `_pages_v_version_hero_slides_parent_id_idx` ON `_pages_v_version_hero_slides` (`_parent_id`);
CREATE INDEX IF NOT EXISTS `_pages_v_version_hero_slides_imagen_idx` ON `_pages_v_version_hero_slides` (`imagen_id`);
