-- Seed data for local development, applied automatically after
-- `supabase db reset`. Mirrors the old PRODUCTS/SEED_BANNERS arrays that
-- used to live in mock-products.ts / banner-store.ts.

insert into public.products
  (slug, name, price, compare_at_price, category, accessory_type, tags, styles, description, sizes, colors, images, stock)
values
  ('floral-wrap-dress', 'Floral Wrap Dress', 5499, null, 'women', null,
   '{new-arrivals,festive}', '{casual}',
   'A lightweight wrap dress in a soft floral print, cut for an easy, flattering fit. Finished with a self-tie waist and a flowing midi hem.',
   '{XS,S,M,L,XL}',
   '[{"name":"Blush","hex":"#e8b4bc"},{"name":"Sage","hex":"#a3b18a"}]',
   '{}', '{"XS":5,"S":6,"M":6,"L":5,"XL":2}'),

  ('pleated-midi-skirt', 'Pleated Midi Skirt', 3799, null, 'women', null,
   '{best-seller}', '{casual,formal}',
   'A fluid pleated midi skirt with a comfortable elastic waistband — dresses up or down with equal ease.',
   '{XS,S,M,L,XL}',
   '[{"name":"Charcoal","hex":"#3f3f3f"},{"name":"Cream","hex":"#f2ead9"}]',
   '{}', '{"XS":3,"S":4,"M":5,"L":4,"XL":2}'),

  ('embroidered-kurti', 'Embroidered Kurti', 4199, 5499, 'women', null,
   '{sale,festive}', '{formal,exclusive}',
   'A hand-embroidered kurti in breathable cotton, detailed with traditional thread work along the neckline and cuffs.',
   '{S,M,L,XL,XXL}', '[]', '{}',
   '{"S":2,"M":2,"L":2,"XL":2,"XXL":1}'),

  ('chiffon-scarf-dress', 'Chiffon Scarf Dress', 4999, null, 'women', null,
   '{new-arrivals}', '{semi-formal,party}',
   'A flowing chiffon dress with a soft scarf neckline, fully lined for comfort. Effortless movement, day to evening.',
   '{XS,S,M,L}', '[{"name":"Dusty Rose","hex":"#c99b9b"}]', '{}',
   '{"XS":3,"S":3,"M":3,"L":2}'),

  ('cotton-co-ord-set', 'Cotton Co-ord Set', 5999, null, 'women', null,
   '{new-arrivals,best-seller}', '{casual}',
   'A matching top and trouser set in breathable cotton — a relaxed silhouette that pairs perfectly on its own.',
   '{XS,S,M,L,XL}', '[]', '{}',
   '{"XS":6,"S":6,"M":6,"L":6,"XL":6}'),

  ('relaxed-linen-shirt', 'Relaxed Linen Shirt', 3599, 4599, 'women', null,
   '{sale,best-seller}', '{casual}',
   'A breathable linen-blend shirt with a relaxed fit and dropped shoulder — a warm-weather wardrobe staple.',
   '{XS,S,M,L,XL}',
   '[{"name":"White","hex":"#f7f7f5"},{"name":"Sky","hex":"#a9c1d9"}]',
   '{}', '{"XS":3,"S":3,"M":3,"L":2,"XL":2}'),

  ('satin-slip-dress', 'Satin Slip Dress', 5799, null, 'women', null,
   '{new-arrivals}', '{party,exclusive}',
   'A bias-cut satin slip dress with adjustable straps — a quiet-luxury staple for evenings out.',
   '{XS,S,M,L}',
   '[{"name":"Champagne","hex":"#e6d3b3"},{"name":"Black","hex":"#232323"}]',
   '{}', '{"XS":2,"S":2,"M":2,"L":2}'),

  ('quilted-mini-purse', 'Quilted Mini Purse', 3299, null, 'accessories', 'purses',
   '{new-arrivals}', '{}',
   'A compact quilted purse with a detachable chain strap — fits the essentials without the bulk.',
   '{}',
   '[{"name":"Blush","hex":"#e8b4bc"},{"name":"Black","hex":"#232323"}]',
   '{}', '{"default":20}'),

  ('structured-tote-bag', 'Structured Tote Bag', 4799, null, 'accessories', 'purses',
   '{}', '{}',
   'A roomy structured tote in soft faux leather — everyday-ready with an internal zip pocket.',
   '{}', '[{"name":"Tan","hex":"#c9a878"}]', '{}', '{"default":14}'),

  ('rose-gold-mesh-watch', 'Rose Gold Mesh Watch', 5499, null, 'accessories', 'watches',
   '{best-seller}', '{}',
   'A slim mesh-strap watch with a rose gold case — dresses up or down effortlessly.',
   '{}', '[]', '{}', '{"default":16}'),

  ('minimalist-leather-watch', 'Minimalist Leather Watch', 4299, 5299, 'accessories', 'watches',
   '{sale}', '{}',
   'A clean-faced watch on a soft leather strap — a quiet everyday staple.',
   '{}',
   '[{"name":"Tan","hex":"#c9a878"},{"name":"Black","hex":"#232323"}]',
   '{}', '{"default":11}'),

  ('layered-pearl-necklace', 'Layered Pearl Necklace', 2599, null, 'accessories', 'jewelry',
   '{new-arrivals}', '{}',
   'A delicate layered necklace with freshwater-style pearls — an easy finishing touch.',
   '{}', '[]', '{}', '{"default":25}'),

  ('gold-hoop-earrings', 'Gold Hoop Earrings', 1899, null, 'accessories', 'jewelry',
   '{best-seller}', '{}',
   'Lightweight gold-tone hoops that go with everything, from daywear to evening.',
   '{}', '[]', '{}', '{"default":30}');

insert into public.banners
  (badge, heading, highlight, body, cta, href, order_index)
values
  ('New Season', 'Modern clothing,', 'delivered.',
   'Thoughtfully made pieces for everyday wear — browse the new collection, no account needed.',
   'Shop New Arrivals', '/category/new-arrivals', 0),

  ('Limited Time', 'Up to 40% off,', 'this week only.',
   'Refresh your wardrobe for less — discounts across dresses, kurtis, and more.',
   'Shop the Sale', '/category/sale', 1),

  ('Dressed Up', 'Made for the,', 'occasion.',
   'From everyday basics to party-ready pieces — find your look for whatever''s next.',
   'Shop Party Wear', '/category/party', 2);
