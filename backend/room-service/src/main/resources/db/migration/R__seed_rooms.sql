-- ==============================================================================
--  room-service  ::  R   repeatable seed — the 20-suite catalog
-- ------------------------------------------------------------------------------
--  Because this is a repeatable migration (R__ prefix), edits here are
--  re-applied automatically on the next `flyway:migrate`.  We use INSERT ...
--  ON DUPLICATE KEY UPDATE so the seed is fully idempotent and tracks the
--  current "source of truth" for room metadata.
-- ==============================================================================

INSERT INTO rooms
    (slug, name, category, price_per_night, max_guests, bedrooms, bathrooms_label, tagline, description, amenities_csv, location, rating, review_count)
VALUES
-- DELUXE (8)
('del-01-cedar',       'Cedar Deluxe',       'DELUXE',    180.00, 2, 1, '1 Bathroom',    'Refined simplicity for the modern traveler.',           'A serene retreat bathed in natural light.',          'Wi-Fi,Smart TV,Air Conditioning,Free Parking,Hair Dryer',                                'Aspen, Colorado', 4.78, 42),
('del-02-alpine',      'Alpine Deluxe',      'DELUXE',    195.00, 2, 1, '1 Bathroom',    'Peak-facing calm, custom wool upholstery.',             'Facing Ajax Peak, layered wool, ash, travertine.',   'Wi-Fi,Smart TV,Air Conditioning,Free Parking,Hair Dryer,Espresso Machine',                'Aspen, Colorado', 4.74, 36),
('del-03-spruce',      'Spruce Deluxe',      'DELUXE',    200.00, 2, 1, '1 Bathroom',    'A green-hued hideaway on the third floor.',             'Spruce-clad accent walls and forest-green mohair.',  'Wi-Fi,Smart TV,Air Conditioning,Free Parking,Hair Dryer',                                'Aspen, Colorado', 4.72, 29),
('del-04-birch',       'Birch Deluxe',       'DELUXE',    210.00, 2, 1, '1 Bathroom',    'Light, bright, quietly nordic-inflected.',              'Bleached oak, white linens, floating stone vanity.', 'Wi-Fi,Smart TV,Air Conditioning,Free Parking,Hair Dryer,Bathtub',                         'Aspen, Colorado', 4.80, 51),
('del-05-juniper',     'Juniper Deluxe',     'DELUXE',    220.00, 2, 1, '1 Bathroom',    'Corner aspect, two-way fireplace.',                     'Dual exposure with a two-way fireplace.',            'Wi-Fi,Smart TV,Fireplace,Free Parking,Hair Dryer,Bathtub',                                'Aspen, Colorado', 4.83, 62),
('del-06-aspen-king',  'Aspen King Deluxe',  'DELUXE',    240.00, 2, 1, '1 Bathroom',    'Our signature king-bed chamber.',                       'Handcrafted walnut king bed, window banquette.',     'Wi-Fi,Smart TV,Air Conditioning,Free Parking,Hair Dryer,Walk-in Closet',                  'Aspen, Colorado', 4.86, 78),
('del-07-terrace',     'Terrace Deluxe',     'DELUXE',    260.00, 2, 1, '1 Bathroom',    'Private terrace, small but yours.',                     'Bluestone terrace, bistro set, laurel planters.',    'Wi-Fi,Smart TV,Air Conditioning,Private Terrace,Hair Dryer',                              'Aspen, Colorado', 4.81, 44),
('del-08-marble',      'Marble Deluxe',      'DELUXE',    270.00, 2, 1, '1 Bathroom',    'An all-marble bath and bronze fittings.',               'Book-matched Calacatta, unlacquered brass.',         'Wi-Fi,Smart TV,Air Conditioning,Free Parking,Hair Dryer,Heated Floors',                   'Aspen, Colorado', 4.89, 55),

-- EXECUTIVE (7)
('exe-01-copper',         'Copper Executive',         'EXECUTIVE', 320.00, 3, 1, '1.5 Bathrooms', 'Space to work. Space to dream.',                   'Private sleeping chamber + lounge + kitchenette.',   'Wi-Fi,Smart TV,Air Conditioning,Kitchenette,Mini-bar,Espresso Machine',                   'Aspen, Colorado', 4.85, 73),
('exe-02-summit',         'Summit Executive',         'EXECUTIVE', 345.00, 3, 1, '1.5 Bathrooms', 'Ski-in convenience at lift line level.',           'Direct ski access via private bridge.',              'Wi-Fi,Smart TV,Ski Storage,Kitchenette,Mini-bar,Boot Warmers',                            'Aspen, Colorado', 4.82, 61),
('exe-03-maroon',         'Maroon Bells Executive',   'EXECUTIVE', 370.00, 3, 1, '1.5 Bathrooms', 'Named for the bells, designed for the view.',      'Floor-to-ceiling south glass frames Maroon Bells.',  'Wi-Fi,Smart TV,Fireplace,Kitchenette,Mini-bar,Espresso Machine',                          'Aspen, Colorado', 4.90, 84),
('exe-04-roaring',        'Roaring Fork Executive',   'EXECUTIVE', 380.00, 3, 1, '1.5 Bathrooms', 'River-facing wrap-around balcony.',                 'A 35-foot wraparound balcony above the river.',      'Wi-Fi,Smart TV,Balcony,Kitchenette,Mini-bar,Espresso Machine',                            'Aspen, Colorado', 4.87, 69),
('exe-05-wagner',         'Wagner Executive',         'EXECUTIVE', 395.00, 3, 1, '1.5 Bathrooms', 'A writer''s suite with library nook.',              'Two walls of shelves, vintage desk, Eames lounger.', 'Wi-Fi,Smart TV,Library,Kitchenette,Mini-bar,Record Player',                               'Aspen, Colorado', 4.88, 52),
('exe-06-independence',   'Independence Executive',   'EXECUTIVE', 420.00, 4, 1, '1.5 Bathrooms', 'Queen sleeper sofa extends capacity to four.',     'Queen sleeper, media cabinet, two full closets.',    'Wi-Fi,Smart TV,Sofa Bed,Kitchenette,Mini-bar,Espresso Machine',                           'Aspen, Colorado', 4.80, 47),
('exe-07-conundrum',      'Conundrum Executive',      'EXECUTIVE', 450.00, 3, 1, '1.5 Bathrooms', 'Hot-springs inspired soaking tub as focal point.', 'Hammered-copper tub anchors the suite.',             'Wi-Fi,Smart TV,Soaking Tub,Kitchenette,Mini-bar,Heated Floors',                           'Aspen, Colorado', 4.91, 88),

-- PENTHOUSE (6)
('pen-01-continental',    'Continental Penthouse',    'PENTHOUSE', 650.00, 4, 2, '2.5 Bathrooms', 'The apex of mountain modernism.',                  'Two-bedroom sanctuary with private jacuzzi.',        'Wi-Fi,Private Jacuzzi,Panoramic View,24/7 Butler,Chef Kitchen',                            'Aspen, Colorado', 4.92, 128),
('pen-02-silver-queen',   'Silver Queen Penthouse',   'PENTHOUSE', 720.00, 4, 2, '2.5 Bathrooms', 'Named for Aspen''s original mining claim.',         'Great-room with 14-foot vaulted ceiling.',           'Wi-Fi,Private Jacuzzi,Panoramic View,24/7 Butler,Chef Kitchen,Wine Fridge',                'Aspen, Colorado', 4.93, 104),
('pen-03-ruthies',        'Ruthie''s Run Penthouse',  'PENTHOUSE', 780.00, 4, 2, '2.5 Bathrooms', 'Ski-in via Ruthie''s at door 4.',                   'Private gear valet, slope-side hot tub.',            'Wi-Fi,Hot Tub,Ski-in/Ski-out,24/7 Butler,Chef Kitchen',                                    'Aspen, Colorado', 4.95, 92),
('pen-04-pyramid',        'Pyramid Peak Penthouse',   'PENTHOUSE', 840.00, 5, 2, '2.5 Bathrooms', 'Our highest-altitude offering.',                    'Top floor, NW exposure, 180-degree glass.',          'Wi-Fi,Steam Room,Panoramic View,24/7 Butler,Chef Kitchen,Wine Fridge',                     'Aspen, Colorado', 4.94, 116),
('pen-05-sundance',       'Sundance Penthouse',       'PENTHOUSE', 920.00, 5, 2, '2.5 Bathrooms', 'Three-sided terrace, outdoor fireplace.',           'Heated terrace, outdoor linear fireplace.',          'Wi-Fi,Terrace Fireplace,Panoramic View,24/7 Butler,Chef Kitchen,Media Room',               'Aspen, Colorado', 4.96, 132),
('pen-06-crest',          'The Crest Penthouse',      'PENTHOUSE', 980.00, 6, 2, '3 Bathrooms',   'The namesake. The whole top floor.',                'Entire fifth floor — rooftop observatory.',          'Wi-Fi,Rooftop Observatory,Private Jacuzzi,24/7 Butler,Chef Kitchen,Dining Room',           'Aspen, Colorado', 4.98, 156)

ON DUPLICATE KEY UPDATE
    name             = VALUES(name),
    category         = VALUES(category),
    price_per_night  = VALUES(price_per_night),
    max_guests       = VALUES(max_guests),
    bedrooms         = VALUES(bedrooms),
    bathrooms_label  = VALUES(bathrooms_label),
    tagline          = VALUES(tagline),
    description      = VALUES(description),
    amenities_csv    = VALUES(amenities_csv),
    location         = VALUES(location),
    rating           = VALUES(rating),
    review_count     = VALUES(review_count);
