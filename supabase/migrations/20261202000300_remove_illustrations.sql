-- Remove as ilustrações provisórias: produtos ficam sem imagem até
-- existirem fotografias oficiais (atualize image_url quando houver).
update public.products set image_url = null where image_url like '/images/products/%';
