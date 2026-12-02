-- =============================================================
-- CASA MOSCOU — Cardápio oficial
-- Preços exatamente como informados. Banana Caramelizada sem preço
-- (NULL) até o valor oficial ser informado.
-- image_url aponta para ilustrações locais (/images/products/...).
-- Para usar fotografias oficiais, atualize image_url (ver README).
-- =============================================================

insert into public.categories (slug, name, description, display_order) values
  ('sobremesas', 'Sobremesas',     'Doces da casa.',                     1),
  ('proteinas',  'Proteínas 120g', 'Porções de proteína de 120g.',       2),
  ('outros',     'Outros',         'Bebidas e acompanhamentos.',         3)
on conflict (slug) do update
  set name = excluded.name,
      description = excluded.description,
      display_order = excluded.display_order;

insert into public.products (slug, name, description, price, category_id, image_url, available, display_order)
select v.slug, v.name, v.description, v.price, c.id, v.image_url, true, v.display_order
from (values
  ('banana-caramelizada', 'Banana Caramelizada', 'Banana caramelizada na hora, creme inglês e sorvete de leite.', null::numeric, 'sobremesas', '/images/products/banana-caramelizada.svg', 1),
  ('churros',             'Churros',             'Doce de leite da Dona Gertrudes.',                                20.00,  'sobremesas', '/images/products/churros.svg',             2),
  ('brownie-com-sorvete', 'Brownie com Sorvete', 'Brownie quentinho, sorvete de creme e crumble crocante da casa.', 25.00,  'sobremesas', '/images/products/brownie-com-sorvete.svg', 3),
  ('iscas-de-frango',     'Iscas de Frango',     null,                                                              10.00,  'proteinas',  '/images/products/iscas-de-frango.svg',     1),
  ('hamburguer',          'Hambúrguer',          null,                                                              14.00,  'proteinas',  '/images/products/hamburguer.svg',          2),
  ('agua-sem-gas',        'Água sem Gás',        null,                                                               4.00,  'outros',     '/images/products/agua-sem-gas.svg',        1),
  ('agua-com-gas',        'Água com Gás',        null,                                                               5.00,  'outros',     '/images/products/agua-com-gas.svg',        2),
  ('sumo-do-limao',       'Sumo do Limão',       null,                                                               2.00,  'outros',     '/images/products/sumo-do-limao.svg',       3)
) as v(slug, name, description, price, category_slug, image_url, display_order)
join public.categories c on c.slug = v.category_slug
on conflict (slug) do update
  set name = excluded.name,
      description = excluded.description,
      price = excluded.price,
      category_id = excluded.category_id,
      image_url = excluded.image_url,
      display_order = excluded.display_order;
