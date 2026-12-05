// Gallery photos grouped by type of work. Every file in lib/gallery.ts must appear in exactly one group.
export type GalleryGroup = { slug: string; title: string; blurb: string; images: string[] };

const p = (n: string) => `/images/gallery/rodas-${n}.jpg`;

export const GALLERY_GROUPS: GalleryGroup[] = [
  {
    slug: 'landscaping',
    title: 'Landscaping & Rock Beds',
    blurb: 'Mulch and rock beds, boulders, planting and new installs.',
    images: ['493', '404', '118', '475', '473', '474', '157', '487', '488', '122', '121', '101', '001', '002', '154', '156', '124', '481', '471', '472', '403', '160', '146', '150', '158', '166', '446', '494', '500', '018', '025', '033', '153', '491', '492', '306', '303', '304', '302', '307', '301', '305', '115', '015', '421', '144', '145'].map(p),
  },
  {
    slug: 'lawn',
    title: 'Lawn Maintenance',
    blurb: 'Weekly mowing, edging and trimming for homes and commercial properties.',
    images: ['045', '476', '416', '044', '413', '477', '450', '455', '437', '411', '412', '414', '415', '410', '417', '422', '424', '425', '449', '451', '452', '454', '456', '447', '478', '479', '480', '482', '483', '485', '486', '495', '496', '501', '035', '040', '061', '065', '070', '430', '432', '438', '439', '448', '499', '401', '402', '050', '423', '489', '453', '484'].map(p),
  },
  {
    slug: 'shrubs',
    title: 'Shrub Trimming & Bush Removal',
    blurb: 'Hedges shaped, overgrown shrubs cut back or taken out.',
    images: ['420', '419', '418', '497', '498', '171', '167', '405', '406', '407', '408', '409', '490', '435', '436'].map(p),
  },
  {
    slug: 'cleanups',
    title: 'Fall Cleanups',
    blurb: 'Leaves blown, collected and hauled away.',
    images: ['465', '467', '462', '461', '466', '463', '464', '469', '468', '426', '428', '427', '429', '434', '457', '458', '459', '460', '502'].map(p),
  },
  {
    slug: 'snow',
    title: 'Snow & Ice Management',
    blurb: 'Plowing, sidewalk clearing and salting for driveways and lots.',
    images: ['277', '106', '099', '443', '440', '442', '441', '444', '470'].map(p),
  },
];
