-- ============================================================
-- PRESENCIA DIGITAL DE LOS NEGOCIOS (opcional)
-- Ejecutar en Supabase → SQL Editor.
--
-- Estos tres campos son texto libre y se muestran como botones/enlaces
-- en el detalle público del negocio (/negocio/[slug]). Son completamente
-- opcionales: pueden quedar NULL y entonces no se renderiza el botón.
--   website   -> URL del sitio web del negocio (p.ej. https://minegocio.com)
--   facebook  -> URL o nombre de la página de Facebook
--   instagram -> handle (@minegocio) o URL del perfil de Instagram
-- ============================================================

alter table businesses
  add column if not exists website text,
  add column if not exists facebook text,
  add column if not exists instagram text;

-- NOTA RLS: la escritura de businesses ya está cubierta por las policies
-- existentes ("Dueno crea negocio" / "Dueno actualiza negocio"), que no
-- restringen columnas. Estos 3 campos text opcionales fluyen por esas
-- mismas policies. No se requieren policies nuevas. Tampoco hacen falta
-- cambios en getBusinesses/getBusinessBySlug: usan `select('*, ...')`, así
-- que las columnas nuevas llegan solas como NULL.

-- Verificación (correr tras aplicar):
-- select column_name from information_schema.columns
--   where table_name='businesses'
--     and column_name in ('website','facebook','instagram');
-- → debe devolver 3 filas.
