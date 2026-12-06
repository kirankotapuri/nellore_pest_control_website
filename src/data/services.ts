export type ServiceCategory = 'structural' | 'crawling' | 'rodent-stinging';

export interface PestService {
  id: string;
  name: string;
  shortTitle: string;
  category: ServiceCategory;
  isHero?: boolean;
  badge: string;
  image: string;
  tagline: string;
  description: string;
  warranty: string;
  turnaround: string;
  safetyRating: string;
  covers: string[];
  signs: string[];
  protocol: string[];
  prep: string[];
  idealFor: string[];
  iconName:
    | 'Pipette'
    | 'ShieldAlert'
    | 'ShieldCheck'
    | 'Bug'
    | 'Sparkles'
    | 'BedDouble'
    | 'Rat'
    | 'Zap'
    | 'Wind'
    | 'Compass';
}

export const PEST_SERVICES: PestService[] = [
  {
    id: 'pre-construction-piping',
    name: 'Pre-Construction Piping / Drip System Installation',
    shortTitle: 'Pre-Construction Piping (Drip System)',
    category: 'structural',
    isHero: true,
    badge: 'FLAGSHIP SPECIALTY',
    image: '/images/piping-site.jpg',
    tagline: 'A permanent, re-chargeable pipe network built into your foundation before the slab is cast.',
    description:
      'Our signature engineered reticulated porous piping network is installed beneath your foundation and along plinth beams before concrete pouring. Through an external flush-mounted junction box, termiticide is pressurized uniformly across the entire soil bed—allowing clean, zero-damage refills for years without digging or breaking floors.',
    warranty: '10-Year Structural Protection Plan',
    turnaround: 'Installed in 1 Day (Pre-Slab)',
    safetyRating: '100% Sealed Sub-Slab • Zero Indoor Odor',
    covers: [
      'New homes, villas, and apartments',
      'Commercial & industrial buildings',
      'Plinth beams, footings, and floor slabs',
    ],
    signs: [
      'You are about to start, or have just started, construction',
      'You want long-term protection built into the structure',
      'You want to top up later without drilling marble, granite, or tiles',
    ],
    protocol: [
      'Site visit, architectural plan review, and soil check',
      'Pipe layout designed around your foundation and plinth grid',
      'Perforated HDPE network laid before concrete with accessible charging ports',
      'Barrier pressurized, charged, and documented with handover certificate',
    ],
    prep: [
      'Share your building plan, built-up area, and number of floors',
      'Tell us your excavation / PCC schedule',
      'Coordinate timing with your site contractor',
    ],
    idealFor: ['New Homes & Villas', 'Apartments', 'Hospitals & Schools', 'Commercial Complexes'],
    iconName: 'Compass',
  },
  {
    id: 'termite-treatment',
    name: 'Termite Treatment (Anti-Termite Treatment)',
    shortTitle: 'Anti-Termite Treatment',
    category: 'structural',
    badge: 'STRUCTURAL SHIELD',
    image: '/images/pests/termite.jpg',
    tagline: 'Targeted treatment for existing buildings: stop active termites and protect woodwork, walls, and floors.',
    description:
      'Subterranean termites silently compromise structural timber, wardrobes, and door frames. We deploy non-repellent, colony-transferring termiticides via precision drill-and-inject soil barriers and wood-core protection to eliminate the entire underground colony.',
    warranty: '5-Year Written Warranty',
    turnaround: '4–6 Hours',
    safetyRating: 'WHO Class-III Low Toxicity • Odorless',
    covers: [
      'Walls, skirting, door & window frames',
      'Wooden furniture, cupboards, and false ceilings',
      'Soil around the building perimeter',
    ],
    signs: [
      'Mud tubes on walls, skirting, or floors',
      'Hollow-sounding wood or crumbling door frames',
      'Winged insects after rain, or paper-thin wood',
    ],
    protocol: [
      'Inspection and mapping of affected subterranean galleries',
      'Precision drill-and-inject / soil barrier treatment as needed',
      'Woodwork preservative treatment and color-matched sealing',
      'Scheduled follow-up check',
    ],
    prep: [
      'Clear access to affected walls and cupboards',
      'Keep children and pets away during treatment',
      'Note where you first saw activity',
    ],
    idealFor: ['Existing Homes', 'Offices', 'Heritage Timber', 'Warehouses'],
    iconName: 'ShieldAlert',
  },
  {
    id: 'cockroach-extermination',
    name: 'Cockroach Extermination',
    shortTitle: 'Cockroach Extermination',
    category: 'crawling',
    badge: 'FAST KNOCKDOWN',
    image: '/images/pests/cockroach.jpg',
    tagline: 'Fast knock-down of active cockroach infestations in kitchens, bathrooms, and drains.',
    description:
      'Designed for active infestations where roaches are visible in drawers, appliances, or during daylight. Our dual-action domino gel baiting and targeted residual spray flush out and eliminate hidden nests in hinges, motors, and drain lines.',
    warranty: '90-Day Service Guarantee',
    turnaround: '45–60 Minutes',
    safetyRating: 'Food-Safe • Odorless Gel Option',
    covers: [
      'Kitchens, cabinets, and appliances',
      'Drains, bathrooms, and utility areas',
      'Homes, hostels, and eateries',
    ],
    signs: [
      'Cockroaches seen in daylight',
      'Droppings resembling black pepper in drawers',
      'Musty smell inside kitchen cabinets',
    ],
    protocol: [
      'Inspect hot-spots, hinges, and drain entry routes',
      'Apply cascading gel bait and targeted residual spray in hiding zones',
      'Provide guidance to cut food and moisture access',
      'Follow-up check for heavy infestations',
    ],
    prep: [
      'Empty the cabinets to be sprayed if requested',
      'Cover or store open food and utensils',
      'Clean up after treatment as advised by technician',
    ],
    idealFor: ['Modular Kitchens', 'Hostels', 'Apartments', 'Eateries'],
    iconName: 'Bug',
  },
  {
    id: 'cockroach-control',
    name: 'Cockroach Control (Preventive)',
    shortTitle: 'Cockroach Control',
    category: 'crawling',
    badge: 'PREVENTIVE AMC',
    image: '/images/technician-inspection.jpg',
    tagline: 'Scheduled preventive protection so cockroaches never get established in kitchens or food businesses.',
    description:
      'Ideal for commercial kitchens, bakeries, offices, and hygiene-conscious homes. Regular preventive gel-matrix rotation and drain-trap barriers stop infestations before they start—complete with service logs for food-safety audits.',
    warranty: 'Quarterly / Monthly AMC',
    turnaround: '30–45 Minutes',
    safetyRating: 'Audit-Ready • Zero Kitchen Disruption',
    covers: [
      'Restaurants, canteens, and bakeries',
      'Apartments and hostels',
      'Offices and corporate pantries',
    ],
    signs: [
      'An occasional cockroach sighting near drains',
      'You want to prevent a problem before it starts',
      'Food-business hygiene & audit requirements',
    ],
    protocol: [
      'Initial kitchen survey and entry-point risk check',
      'Preventive odorless gel & drain-barrier plan',
      'Scheduled recurring service visits',
      'Digital service records for compliance files',
    ],
    prep: [
      'Share your kitchen or pantry operating hours',
      'Fix plumbing leaks and keep floor traps clean',
      'Nominate a point of contact for scheduled visits',
    ],
    idealFor: ['Restaurants & Bakeries', 'Hospitals', 'Corporate Pantries', 'Apartments'],
    iconName: 'ShieldCheck',
  },
  {
    id: 'ant-extermination',
    name: 'Ant Extermination',
    shortTitle: 'Ant Extermination',
    category: 'crawling',
    badge: 'COLONY ELIMINATION',
    image: '/images/pests/ant.jpg',
    tagline: 'Trace trails to the nest, treat the colony, and block entry so ants stop coming back.',
    description:
      'Store-bought sprays scatter ant colonies and cause them to split. Our slow-acting attractant baits are carried directly back to the nest by worker ants, collapsing the queen and entire colony while sealing perimeter entry points.',
    warranty: '60-Day Trail-Free Guarantee',
    turnaround: '45 Minutes',
    safetyRating: 'Child & Pet Friendly Application',
    covers: [
      'Kitchens, pantries, and balconies',
      'Wall cracks, window frames, and garden edges',
      'Black, red fire, and carpenter ants',
    ],
    signs: [
      'Steady trails to food or sweets',
      'Tiny sawdust piles near wooden frames',
      'Ants returning soon after wiping counters',
    ],
    protocol: [
      'Find the foraging trail and locate the likely nest',
      'Apply protein/sugar gel baits and targeted perimeter treatment',
      'Seal entry points where possible',
      'Follow-up if colony activity continues',
    ],
    prep: [
      'Store open food in sealed containers',
      'Wipe counters before the visit',
      'Tell us where trails are strongest',
    ],
    idealFor: ['Homes', 'Cafes', 'Ground-Floor Flats', 'Garden Villas'],
    iconName: 'Sparkles',
  },
  {
    id: 'bed-bug-extermination',
    name: 'Bed Bug Extermination',
    shortTitle: 'Bed Bug Extermination',
    category: 'crawling',
    badge: '2-STAGE ERADICATION',
    image: '/images/pests/bedbug.jpg',
    tagline: 'Thorough, targeted treatment of beds, frames, and hiding spots, with a follow-up to confirm eradication.',
    description:
      'Bed bugs hide deep inside mattress seams, box-spring joints, and switchboards. We execute a strict two-visit protocol using micro-mist residual formulations and targeted crack treatment to destroy adults, nymphs, and newly hatched eggs.',
    warranty: '90-Day Sleep-Safe Warranty',
    turnaround: '2–3 Hours (2 Visits)',
    safetyRating: 'Zero Staining on Fabrics & Mattresses',
    covers: [
      'Mattresses, bed frames, and headboards',
      'Sofas, curtains, and skirting gaps',
      'Homes, PGs, hostels, and hotels',
    ],
    signs: [
      'Itchy bites in lines or clusters after sleeping',
      'Tiny dark spots or blood stains on sheets',
      'Musty odour near the bed',
    ],
    protocol: [
      'Detailed inspection of beds, joints, and hiding places',
      'Targeted non-staining treatment of all affected zones',
      'Guidance on hot-washing and sealing textiles',
      'Mandatory follow-up visit to verify egg-cycle break',
    ],
    prep: [
      'Wash bedding on a hot cycle and bag it',
      'Declutter around beds and headboards',
      'Do not move infested items room-to-room',
    ],
    idealFor: ['Bedrooms', 'Hotels & Hostels', 'PG Accommodations', 'Clinics'],
    iconName: 'BedDouble',
  },
  {
    id: 'flea-mite-extermination',
    name: 'Flea and Mite Extermination',
    shortTitle: 'Flea & Mite Extermination',
    category: 'crawling',
    badge: 'IGR MICRO-MIST',
    image: '/images/pests/flea.jpg',
    tagline: 'Remove fleas and mites from bedding, carpets, and pet areas, and break the life-cycle.',
    description:
      'Fleas and dust/bird mites reproduce rapidly in carpets, pet bedding, and upholstery. We use ULV micro-misting combined with Insect Growth Regulators (IGR) that halt larvae development and restore comfort to living spaces.',
    warranty: '60-Day Relief Guarantee',
    turnaround: '60–90 Minutes',
    safetyRating: 'Pet-Safe Once Dry (2 Hours)',
    covers: [
      'Carpets, sofas, and bedding',
      'Pet resting areas and kennels',
      'Homes with pets or bird-nesting balconies',
    ],
    signs: [
      'Small itchy bites on ankles or arms',
      'Pets scratching constantly',
      'Tiny jumping insects on fabrics or socks',
    ],
    protocol: [
      'Identify source and affected fabric zones',
      'Treat fabrics, floors, and skirting cracks with IGR mist',
      'Advise on pet care and hot-cycle washing',
      'Follow-up to break the hatching cycle',
    ],
    prep: [
      'Wash pet bedding on a hot cycle',
      'Vacuum floors and sofas beforehand',
      'Consult your vet about treating pets concurrently',
    ],
    idealFor: ['Pet-Friendly Homes', 'Upholstered Offices', 'Balconies', 'Carpets'],
    iconName: 'Zap',
  },
  {
    id: 'hornet-wasp-extermination',
    name: 'Hornet and Wasp Extermination',
    shortTitle: 'Hornet & Wasp Extermination',
    category: 'rodent-stinging',
    badge: 'PPE RAPID RESPONSE',
    image: '/images/pests/hornet.jpg',
    tagline: 'Safe removal of hornet and wasp nests by trained technicians—never attempt DIY.',
    description:
      'Aggressive hornet and paper-wasp nests pose severe sting risks to families and staff. Our certified technicians wear full-body sting-proof PPE and perform dusk/dawn knock-down neutralization and complete nest removal.',
    warranty: 'Nest-Removal Guarantee',
    turnaround: '45–60 Minutes (Same-Day)',
    safetyRating: 'Zero-Risk Perimeter Isolation',
    covers: [
      'Nests on roofs, eaves, and trees',
      'Balconies, terraces, and compound walls',
      'Homes, schools, and offices',
    ],
    signs: [
      'Visible honeycomb/mud nest or heavy wasp traffic',
      'Aggressive stinging insects near an entrance',
      'Buzzing inside walls, AC units, or ceilings',
    ],
    protocol: [
      'Locate and assess nest height and species',
      'Full PPE protective-gear treatment, often at dusk',
      'Safe physical removal and disposal of the nest',
      'Preventive deterrent advice',
    ],
    prep: [
      'Keep everyone indoors and away from the nest',
      'Do not disturb or spray it yourself',
      'Tell us the exact location and approximate size',
    ],
    idealFor: ['Villas & Terraces', 'Schools', 'Industrial Sheds', 'Apartments'],
    iconName: 'Wind',
  },
  {
    id: 'rodent-extermination',
    name: 'Rodent Extermination',
    shortTitle: 'Rodent Extermination',
    category: 'rodent-stinging',
    badge: 'SMART BAITING + PROOFING',
    image: '/images/pests/rodent.jpg',
    tagline: 'Inspection, trapping, and structural proofing to remove rats and mice and keep them out.',
    description:
      'Rats and mice damage electrical wiring, false ceilings, and stored goods. Our integrated rodent management pairs locked tamper-resistant bait stations with strategic trapping and physical entry-point proofing.',
    warranty: 'AMC & 90-Day Coverage',
    turnaround: '1–2 Hours',
    safetyRating: 'Tamper-Proof Locked Stations',
    covers: [
      'Kitchens, storerooms, and false ceilings',
      'Warehouses, garages, and godowns',
      'Homes, shops, and offices',
    ],
    signs: [
      'Droppings and gnaw marks on doors or boxes',
      'Scratching sounds inside ceilings at night',
      'Chewed electrical wires or food packs',
    ],
    protocol: [
      'Find runways, burrows, and structural entry points',
      'Deploy locked bait stations and trapping where appropriate',
      'Provide entry-proofing recommendations',
      'Scheduled follow-up visit',
    ],
    prep: [
      'Store food in sealed metal/glass containers',
      'Declutter storage areas for inspection',
      'Tell us where you hear or see activity',
    ],
    idealFor: ['Warehouses', 'Garages', 'Restaurants', 'Independent Houses'],
    iconName: 'Rat',
  },
  {
    id: 'spider-extermination',
    name: 'Spider Extermination',
    shortTitle: 'Spider Extermination',
    category: 'crawling',
    badge: 'DE-WEBBING + BARRIER',
    image: '/images/pests/spider.jpg',
    tagline: 'Clear webs and treat hiding spots, with perimeter prevention to stop spiders returning.',
    description:
      'Spiders thrive around exterior floodlights, high ceilings, and warehouse rafters. We perform telescopic de-webbing, egg-sac removal, and micro-encapsulated perimeter spraying that also reduces the flying insects spiders feed on.',
    warranty: '60-Day Web-Free Guarantee',
    turnaround: '60 Minutes',
    safetyRating: 'Non-Staining on Paint & Glass',
    covers: [
      'Corners, high ceilings, and storage rooms',
      'Garages, balconies, and gardens',
      'Homes and commercial showrooms',
    ],
    signs: [
      'Frequent cobwebs in ceiling corners',
      'Spiders gathering near windows and outdoor lights',
      'Silky egg sacs in quiet spaces',
    ],
    protocol: [
      'Inspection of corners, rafters, and wall cavities',
      'Telescopic web & egg-sac removal and residual treatment',
      'Treating the perimeter insects spiders feed on',
      'Preventive exterior lighting advice',
    ],
    prep: [
      'Clear clutter from storage corners',
      'Keep unnecessary outdoor lights off at night',
      'Tell us about any unusual spider sightings',
    ],
    idealFor: ['Duplex Homes', 'Showrooms', 'Warehouses', 'Farmhouses'],
    iconName: 'Pipette',
  },
];
