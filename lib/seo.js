import { DEFAULT_SITE_SETTINGS, getSiteBaseUrl } from './validation.js';

export const OG_IMAGE_PATH = '/og-image.jpg';
export const OG_IMAGE_ALT =
  'NIK EXPORTS — Brand-new Indian commercial trucks, buses, JCB machinery, and tractors ready for export from Mundra and Nhava Sheva ports';

export const DEFAULT_SEO_TITLE = 'NIK EXPORTS | Indian Trucks, Buses & Machinery Exporter';
export const DEFAULT_SEO_DESCRIPTION =
  'Export-ready brand new Indian trucks, buses, JCB machinery & tractors (LHD & RHD). Tata, Ashok Leyland, Eicher & Mahindra shipped FOB Mundra / Nhava Sheva to Africa.';

export const CORE_KEYWORDS = [
  'Indian trucks exporter',
  'Tata LPT 1618 export',
  'Ashok Leyland 1718 price',
  'Eicher Pro 6018 Africa',
  'commercial vehicles export India',
  'LHD trucks exporter India',
  'RHD trucks exporter Africa',
  'tipper truck export India',
  'prime mover tractor head India',
  'Tata Starbus export',
  'Ashok Leyland Viking bus export',
  'JCB backhoe loader export India',
  'Mahindra tractor export Africa',
  'Swaraj Sonalika tractor export',
  'special application vehicles India',
  'fire truck water tanker exporter India',
  'FOB Mundra Nhava Sheva vehicle export',
];

export const GLOBAL_FAQ_ITEMS = [
  {
    question: 'Which African and international countries do you export commercial vehicles to?',
    answer:
      'NIK EXPORTS ships brand-new Indian trucks, buses, construction machinery, and agricultural tractors across West Africa (Nigeria, Ghana, Senegal, Côte d’Ivoire, Guinea, Sierra Leone, Togo, Benin, Liberia, Gambia), Central Africa (DRC, Cameroon, Congo-Brazzaville, Angola, Gabon, Chad, Equatorial Guinea), East Africa (Kenya, Uganda, Tanzania, Ethiopia, Rwanda, Burundi, Somalia/Somaliland, Djibouti), and Southern Africa (Zambia, Mozambique, Zimbabwe, Malawi), as well as Middle East, Latin America, and Asian markets.',
  },
  {
    question: 'Do you supply both Left-Hand Drive (LHD) and Right-Hand Drive (RHD) vehicles?',
    answer:
      'Yes. We supply factory-built export-ready LHD configurations for West Africa, Central Africa, Ethiopia, Djibouti, and Sudan, and RHD configurations for Kenya, Uganda, Tanzania, Zambia, Zimbabwe, Mozambique, and Malawi. Steering side, tropicalized cooling, axle ratios, and emission specs are matched to your destination country regulations.',
  },
  {
    question: 'Which Indian ports and shipping terms (FOB / CIF) do you offer?',
    answer:
      'Vehicles and heavy equipment are dispatched primarily FOB Mundra or FOB Nhava Sheva (JNPT Mumbai), as well as CIF to major African seaports including Lagos (Apapa/Tin Can), Tema, Dakar, Abidjan, Conakry, Douala, Pointe-Noire, Luanda, Matadi, Mombasa, Dar es Salaam, Djibouti (serving transit corridors to landlocked Ethiopia and South Sudan), Beira, and Maputo via Ro-Ro, Flat Rack, or containerized sea freight.',
  },
  {
    question: 'What brands and commercial vehicle categories can you supply?',
    answer:
      'We export brand-new trucks (Tata LPT 1618, Ashok Leyland 1718, Eicher Pro 6018, tipper trucks, prime movers, tractor heads, 10-ton and 16-ton cargo trucks, Tata Xenon 4x4 LHD, Mahindra Scorpio Pickup 4x4), buses (30, 45, and 52-seater staff and school buses, Tata Starbus, Tata Cityride, Ashok Leyland Viking), construction machinery (JCB backhoe loaders, wheel loaders, excavators, road rollers), and tractors (Mahindra, Swaraj, Sonalika, and agricultural implements).',
  },
  {
    question: 'Can you fabricate special application vehicles to tender or municipal specifications?',
    answer:
      'Yes. Working with OEM chassis partners and certified Indian body builders, we supply turnkey special application vehicles including fire fighting trucks, potable water tankers, fuel bowser tankers, hydraulic garbage compactors, ICU and patient transport ambulances, and mobile service workshops built to municipal, mining, and NGO tender specifications.',
  },
  {
    question: 'What payment terms and Pre-Shipment Inspection (PSI) certificates are available?',
    answer:
      'We accept Telegraphic Transfer (TT / advance bank transfer) and irrevocable Letter of Credit (LC at sight) from approved international banks. For corridors such as Sudan, South Sudan, Mali, Burkina Faso, Niger, CAR, and Eritrea, we operate strictly on confirmed LC or advance payment terms. Every shipment includes full export documentation, Bill of Lading, Certificate of Origin, and destination-required Pre-Shipment Inspection (SGS, Bureau Veritas, Intertek, QISJ, or JEVIC).',
  },
  {
    question: 'How can fleet buyers, dealers, or distributors request a wholesale quotation?',
    answer:
      'Select any vehicle or machinery listing and submit the Request Export Quotation form or message our export desk directly on WhatsApp. Share your destination port, required steering side (LHD or RHD), quantity, and preferred Incoterms (FOB Mundra / Nhava Sheva or CIF), and our specialists will issue a proforma quotation with technical spec sheets and vessel lead times.',
  },
];

export const EXPORT_HUBS = [
  {
    slug: 'west-africa',
    regionLabel: 'West Africa Corridor',
    shortName: 'West Africa',
    steering: 'LHD (Left-Hand Drive)',
    steeringCode: 'LHD',
    headline: 'Indian Commercial Trucks, Buses & Tractors Export to West Africa (LHD)',
    seoTitle: 'West Africa LHD Trucks & Buses Exporter India',
    seoDescription:
      'Brand new LHD Indian trucks, Tata LPT 1618, tippers, buses, JCB machinery & Mahindra tractors exported FOB Mundra/Nhava Sheva to Nigeria, Ghana, Senegal & Côte d’Ivoire.',
    summary:
      'Factory-built Left-Hand Drive (LHD) commercial fleets engineered for West African highways, port haulage, mining, and municipal projects—dispatched directly from Mundra and Nhava Sheva ports.',
    tier1Countries: ['Nigeria', 'Ghana', 'Senegal', 'Côte d’Ivoire', 'Guinea', 'Sierra Leone'],
    tier2Countries: ['Togo', 'Benin', 'Liberia', 'Gambia'],
    tier3Countries: ['Mali', 'Burkina Faso', 'Niger'],
    paymentNote:
      'Standard TT and irrevocable LC accepted across ECOWAS ports. For Mali, Burkina Faso, and Niger transit orders, confirmed LC or advance payment applies.',
    ports: ['Lagos / Apapa (Nigeria)', 'Tema (Ghana)', 'Dakar (Senegal)', 'Abidjan (Côte d’Ivoire)', 'Conakry (Guinea)', 'Lomé & Cotonou'],
    featuredCategories: ['trucks', 'buses', 'machinery', 'agriculture'],
    popularModels: [
      'Tata LPT 1618 Cargo & Tipper (LHD)',
      'Ashok Leyland 1718 Heavy Duty Truck (LHD)',
      'Eicher Pro 6018 Haulage & Prime Mover',
      'Tata Xenon 4x4 LHD & Mahindra Scorpio Pickup 4x4',
      '30 / 45 / 52 Seater Staff & School Buses',
      'JCB Backhoe Loader & Wheel Loaders',
      'Mahindra, Swaraj & Sonalika Agricultural Tractors',
    ],
    multilingual: [
      {
        lang: 'fr',
        label: 'Français (Afrique de l’Ouest)',
        headline: 'Exportation de camions Tata neufs, autobus et tracteurs agricoles depuis l’Inde',
        body: 'NIK EXPORTS fournit des véhicules utilitaires neufs conduite à gauche (LHD) prêts à l’exportation FOB Mundra / Nhava Sheva ou CIF Dakar, Abidjan, Conakry, Lomé et Cotonou : camion Tata neuf export, camion benne Inde, tracteur routier, camion-citerne eau et carburant, camion pompier, autobus Inde (30 à 52 places) et tracteur agricole Inde (Mahindra, Swaraj, Sonalika).',
      },
    ],
    faqs: [
      {
        question: 'Are all trucks and pickups for West Africa supplied in Left-Hand Drive (LHD)?',
        answer:
          'Yes. Every truck, bus, 4x4 pickup, and special application vehicle exported to Nigeria, Ghana, Senegal, Côte d’Ivoire, Guinea, Sierra Leone, Togo, Benin, Liberia, Gambia, Mali, Burkina Faso, and Niger is supplied in factory Left-Hand Drive (LHD) configuration.',
      },
      {
        question: 'How do you ship commercial vehicles to Lagos, Tema, Dakar, and Abidjan?',
        answer:
          'We dispatch via regular Ro-Ro vessels and containerized/Flat Rack sailings from Mundra and Nhava Sheva (India) to Apapa/Tin Can Island, Tema, Dakar, Abidjan, Conakry, Lomé, and Cotonou, complete with Bill of Lading, Certificate of Origin, and destination inspection certificates.',
      },
    ],
  },
  {
    slug: 'central-africa',
    regionLabel: 'Central Africa Corridor',
    shortName: 'Central Africa',
    steering: 'LHD (Left-Hand Drive)',
    steeringCode: 'LHD',
    headline: 'Heavy-Duty LHD Trucks, Tippers & Machinery Export to Central Africa',
    seoTitle: 'Central Africa LHD Trucks, Tippers & Machinery India',
    seoDescription:
      'Export-ready LHD Indian tipper trucks, prime movers, 4x4 pickups, buses & JCB loaders shipped from India to DRC, Cameroon, Congo-Brazzaville, Angola & Gabon.',
    summary:
      'High-ground-clearance Left-Hand Drive (LHD) tipper trucks, timber & mining haulers, 4x4 pickups, and yellow-metal machinery built for Central African terrain and infrastructure corridors.',
    tier1Countries: ['DR Congo (DRC)', 'Cameroon', 'Congo-Brazzaville', 'Angola'],
    tier2Countries: ['Gabon', 'Chad', 'Equatorial Guinea'],
    tier3Countries: ['Central African Republic (CAR)'],
    paymentNote:
      'Confirmed irrevocable LC or advance bank transfer required for inland transit corridors including Chad and Central African Republic (CAR).',
    ports: ['Douala (Cameroon)', 'Pointe-Noire (Congo)', 'Luanda (Angola)', 'Matadi (DRC)', 'Libreville / Owendo (Gabon)'],
    featuredCategories: ['trucks', 'machinery', 'buses', 'agriculture'],
    popularModels: [
      '6x4 Heavy Tipper Trucks & Quarry Dumpers (LHD)',
      'Tata LPT 1618 & 10-Ton / 16-Ton Cargo Trucks',
      'Prime Mover & Tractor Head Units for Port Haulage',
      'Tata Xenon 4x4 LHD & Mahindra Scorpio Pickup 4x4',
      'JCB Backhoe Loaders, Excavators & Road Rollers',
      'Fuel Tankers, Water Tankers & Mobile Workshops',
    ],
    multilingual: [
      {
        lang: 'fr',
        label: 'Français (Afrique Centrale)',
        headline: 'Camions bennes, camions Tata neufs et engins de chantier pour l’Afrique Centrale',
        body: 'Fournisseur direct en Inde pour importateurs et entreprises de BTP en RDC, Cameroun, Congo-Brazzaville, Gabon et Tchad : camion Tata neuf export, camion benne Inde 6x4, camion-citerne, camion pompier, autobus Inde et tracteur agricole Inde expédiés FOB Mundra / Nhava Sheva ou CIF Douala, Pointe-Noire et Matadi.',
      },
      {
        lang: 'pt',
        label: 'Português (Angola)',
        headline: 'Camiões Tata novos, autocarros e tractores agrícolas exportados da Índia para Angola',
        body: 'A NIK EXPORTS fornece camiões Tata novos (LHD), camiões basculantes, autocarros Índia para transporte escolar e de pessoal, máquinas JCB e tractores Mahindra com envio direto FOB Mundra / Nhava Sheva ou CIF Porto de Luanda.',
      },
    ],
    faqs: [
      {
        question: 'Can you deliver heavy trucks and machinery to Luanda, Douala, and Matadi?',
        answer:
          'Yes. We ship regularly to Douala (Cameroon), Pointe-Noire (Congo-Brazzaville), Matadi (DR Congo), Luanda (Angola), and Libreville (Gabon) on FOB Mundra / Nhava Sheva or CIF basis.',
      },
      {
        question: 'Do you support fleet dealers and mining contractors with spare parts packages?',
        answer:
          'Yes. Wholesale importers, fleet dealers, and mining or construction contractors can bundle OEM fast-moving maintenance kits and filters with their initial truck, bus, or machinery shipment.',
      },
    ],
  },
  {
    slug: 'east-africa',
    regionLabel: 'East Africa & Horn Corridor',
    shortName: 'East Africa & Djibouti',
    steering: 'RHD & LHD Available',
    steeringCode: 'RHD / LHD',
    headline: 'RHD & LHD Indian Trucks, Buses & Transit Fleets for East Africa & Djibouti',
    seoTitle: 'East Africa RHD & LHD Trucks, Buses Exporter India',
    seoDescription:
      'Brand new RHD trucks & buses for Kenya, Uganda & Tanzania, plus LHD commercial fleets for Ethiopia, Djibouti transit port & Sudan shipped FOB Mundra/Nhava Sheva.',
    summary:
      'Dual-configuration export desk supplying RHD fleets for Kenya, Uganda, Tanzania, and Rwanda alongside factory LHD commercial trucks and buses for Ethiopia, Djibouti logistics operators, and Horn corridors.',
    tier1Countries: ['Kenya (RHD)', 'Uganda (RHD)', 'Tanzania (RHD)', 'Ethiopia (LHD)'],
    tier2Countries: ['Djibouti (LHD — Transit Port for Ethiopia & South Sudan)', 'Rwanda', 'Burundi', 'Somalia / Somaliland'],
    tier3Countries: ['Sudan (LHD)', 'South Sudan', 'Eritrea'],
    paymentNote:
      'Djibouti serves as the primary maritime gateway for landlocked Ethiopia and South Sudan freight fleets. Orders for Sudan, South Sudan, and Eritrea are processed strictly under confirmed LC or advance payment.',
    ports: ['Mombasa (Kenya)', 'Dar es Salaam (Tanzania)', 'Port of Djibouti (Transit to Ethiopia & South Sudan)', 'Berbera & Port Sudan'],
    featuredCategories: ['trucks', 'buses', 'agriculture', 'machinery'],
    popularModels: [
      'Tata LPT 1618 & Ashok Leyland 1718 (RHD & LHD)',
      'Eicher Pro 6018 & Long-Haul Tractor Heads',
      'Tata Starbus, Tata Cityride & Ashok Leyland Viking Buses',
      '30 / 45 / 52 Seater School & Staff Buses',
      'Mahindra, Swaraj & Sonalika Tractors + Implements',
      'Water Tankers, Fuel Tankers & Ambulances',
    ],
    multilingual: [
      {
        lang: 'fr',
        label: 'Français (Djibouti & Transit)',
        headline: 'Flottes LHD pour transitaires et transporteurs au Port de Djibouti',
        body: 'Fourniture directe pour sociétés de logistique et fret à Djibouti (corridor Éthiopie et Soudan du Sud) : camion Tata neuf export, camion benne Inde, tracteur routier, camion-citerne, autobus Inde et camion pompier.',
      },
      {
        lang: 'ar',
        label: 'العربية (السودان وجيبوتي)',
        dir: 'rtl',
        headline: 'شاحنات هندية للتصدير وحافلات ومعدات ثقيلة إلى السودان وجيبوتي وشرق أفريقيا',
        body: 'توفر NIK EXPORTS شاحنات هندية للتصدير بمقود أيسر (LHD) جاهزة للشحن من موانئ موندرا ونافا شيفا، بما في ذلك شاحنة قلاب تاتا، شاحنات نقل البضائع، صهاريج المياه والوقود، وحافلات أشوك ليلاند وتاتا الجديدة مع شروط دفع عبر اعتماد مستندي معزز أو تحويل مسبق.',
      },
    ],
    faqs: [
      {
        question: 'Which East African countries require RHD vs LHD vehicles?',
        answer:
          'Kenya, Uganda, and Tanzania operate Right-Hand Drive (RHD) fleets, while Ethiopia, Djibouti, and Sudan operate Left-Hand Drive (LHD). We verify destination steering rules before booking production or port dispatch.',
      },
      {
        question: 'Do you work with logistics companies at the Port of Djibouti?',
        answer:
          'Yes. We supply LHD prime movers, tractor heads, cargo trucks, fuel tankers, and heavy equipment to freight and logistics companies operating through the Port of Djibouti serving Ethiopia and South Sudan.',
      },
    ],
  },
  {
    slug: 'southern-africa',
    regionLabel: 'Southern Africa Corridor',
    shortName: 'Southern Africa',
    steering: 'RHD (Right-Hand Drive)',
    steeringCode: 'RHD',
    headline: 'Right-Hand Drive (RHD) Trucks, Buses & Agricultural Tractors for Southern Africa',
    seoTitle: 'Southern Africa RHD Trucks & Tractors Exporter India',
    seoDescription:
      'Export-ready RHD Indian trucks, Tata Starbus, Ashok Leyland buses, JCB machinery & Mahindra/Swaraj/Sonalika tractors shipped from India to Zambia, Mozambique, Zimbabwe & Malawi.',
    summary:
      'Factory Right-Hand Drive (RHD) cargo haulers, mining tippers, staff buses, yellow-metal equipment, and farm tractors shipped via Beira, Maputo, Dar es Salaam, and Walvis Bay gateways.',
    tier1Countries: ['Zambia', 'Mozambique', 'Zimbabwe', 'Malawi'],
    tier2Countries: [],
    tier3Countries: [],
    paymentNote:
      'Flexible FOB Mundra / Nhava Sheva and CIF Beira, Maputo, or Dar es Salaam shipping with SADC transit documentation support for landlocked Zambia, Zimbabwe, and Malawi.',
    ports: ['Beira (Mozambique)', 'Maputo (Mozambique)', 'Dar es Salaam (Transit to Zambia & Malawi)', 'Walvis Bay (Transit Corridor)'],
    featuredCategories: ['trucks', 'buses', 'agriculture', 'machinery'],
    popularModels: [
      'Tata LPT 1618 & Ashok Leyland 1718 RHD Cargo Trucks',
      'Tipper Trucks & Copperbelt Mining Haulers (RHD)',
      'Tata Starbus & Ashok Leyland Viking 52-Seater Buses',
      'Mahindra, Swaraj & Sonalika Tractors with Implements',
      'JCB Backhoe Loaders, Excavators & Road Rollers',
      'Ambulances, Fire Trucks & Mobile Service Workshops',
    ],
    multilingual: [
      {
        lang: 'pt',
        label: 'Português (Moçambique)',
        headline: 'Camiões Tata novos, autocarros e tractores agrícolas da Índia para Moçambique',
        body: 'Exportamos veículos comerciais novos de volante à direita (RHD) para Moçambique (Portos de Maputo e Beira): camiões Tata novos, camiões basculantes, autocarros Índia para transporte urbano e escolar, máquinas JCB e tractores Mahindra, Swaraj e Sonalika com alfaias agrícolas.',
      },
    ],
    faqs: [
      {
        question: 'Can you export RHD trucks and tractors to landlocked Zambia, Zimbabwe, and Malawi?',
        answer:
          'Yes. We ship RHD trucks, buses, JCB loaders, and agricultural tractors to Beira, Maputo, or Dar es Salaam with complete transit-ready commercial invoices and Bills of Lading for clearing agents.',
      },
      {
        question: 'Do you supply agricultural implements along with Mahindra, Swaraj, and Sonalika tractors?',
        answer:
          'Yes. We containerize brand-new 2WD and 4WD tractors together with disc ploughs, harrows, trailers, planters, and rotavators to optimize sea freight cost per unit.',
      },
    ],
  },
  {
    slug: 'special-vehicles',
    regionLabel: 'Custom OEM Fabrications',
    shortName: 'Special Application Vehicles',
    steering: 'LHD & RHD Custom Builds',
    steeringCode: 'LHD & RHD',
    headline: 'Special Application Vehicles Exporter from India — Fire Trucks, Tankers & Ambulances',
    seoTitle: 'Fire Trucks, Tankers & Special Vehicles Exporter India',
    seoDescription:
      'Turnkey Indian special application vehicles (LHD & RHD): fire trucks, water & fuel tankers, garbage compactors, ambulances & mobile workshops shipped FOB Mundra/Nhava Sheva.',
    summary:
      'Purpose-built municipal, emergency, mining, and NGO vehicles fabricated on heavy-duty Indian OEM chassis (Tata, Ashok Leyland, Eicher, Mahindra) in both LHD and RHD configurations.',
    tier1Countries: ['West Africa (LHD)', 'Central Africa (LHD)', 'East Africa (RHD & LHD)', 'Southern Africa (RHD)'],
    tier2Countries: ['Municipalities & Government Tenders', 'Mining & Construction Camps', 'NGO & Humanitarian Fleets'],
    tier3Countries: [],
    paymentNote:
      'Full technical drawings, chassis approvals, pump & hydraulic test reports, and Pre-Shipment Inspection certificates supplied for government tenders and institutional buyers.',
    ports: ['FOB Mundra (India)', 'FOB Nhava Sheva / JNPT (India)', 'CIF Worldwide Seaports'],
    featuredCategories: ['trucks', 'machinery', 'buses'],
    popularModels: [
      'Fire Fighting Trucks & Water/Foam Tenders (4,000L – 12,000L)',
      'Potable Water Tankers & Dust Suppression Bowsers',
      'Fuel Tankers & Oil Bowsers with Dispensing Pumps',
      'Hydraulic Garbage Compactor & Refuse Collection Trucks',
      '4x4 & Van ICU / Patient Transport Ambulances',
      'Mobile Maintenance Workshops & Lube Service Trucks',
    ],
    multilingual: [
      {
        lang: 'fr',
        label: 'Français (Véhicules Spéciaux)',
        headline: 'Camion pompier, camion-citerne, benne à ordures et ambulance sur châssis indien',
        body: 'Fabrication sur mesure conduite à gauche (LHD) ou à droite (RHD) : camion pompier, camion-citerne eau et carburant, camion benne tasseuse à ordures, ambulance médicalisée et atelier mobile sur châssis Tata, Ashok Leyland ou Eicher.',
      },
    ],
    faqs: [
      {
        question: 'Can special application vehicles be built to custom tank capacity or tender specifications?',
        answer:
          'Yes. We fabricate fire trucks, water tankers, fuel tankers, garbage compactors, ambulances, and mobile workshops on LHD or RHD Tata, Ashok Leyland, Eicher, and Mahindra chassis according to your exact tender datasheet.',
      },
      {
        question: 'What inspection and quality testing is done before shipping fabricated vehicles?',
        answer:
          'Every fabricated unit undergoes hydrostatic tank testing, hydraulic/pump load verification, electrical load testing, and independent Pre-Shipment Inspection (SGS / Bureau Veritas / Intertek) prior to dispatch from Mundra or Nhava Sheva.',
      },
    ],
  },
];

export function getExportHubBySlug(slug) {
  if (!slug || typeof slug !== 'string') return null;
  const normalized = slug.trim().toLowerCase();
  return EXPORT_HUBS.find((hub) => hub.slug === normalized) || null;
}

export function getCategorySeo(slug, title) {
  const safeTitle = title || 'Commercial Vehicles';
  const key = String(slug || '').toLowerCase();

  if (key.includes('truck') || key.includes('tipper') || key.includes('pickup')) {
    return {
      title: `${safeTitle} Export India — Tata, Ashok Leyland & Eicher`,
      description:
        'Brand new LHD & RHD Indian trucks for export: Tata LPT 1618, Ashok Leyland 1718, Eicher Pro 6018, tippers, prime movers, cargo trucks & 4x4 pickups FOB Mundra/Nhava Sheva.',
      keywords: [
        'tata lpt 1618 export',
        'ashok leyland 1718 price',
        'eicher pro 6018 africa',
        'tipper truck export india',
        'prime mover tractor head',
        'cargo truck 10 ton 16 ton',
        'tata xenon 4x4 LHD',
        'mahindra scorpio pickup 4x4 export',
        'FOB Mundra Nhava Sheva trucks',
      ],
      intro:
        'Explore brand-new, export-ready Indian commercial trucks including Tata LPT 1618, Ashok Leyland 1718, Eicher Pro 6018, heavy tipper trucks, prime movers, tractor heads, 10-ton & 16-ton cargo haulers, and 4x4 pickups—supplied in both LHD and RHD configurations FOB Mundra / Nhava Sheva.',
      steeringNote: 'Available in LHD (West/Central Africa, Ethiopia, Djibouti) & RHD (East/Southern Africa)',
    };
  }

  if (key.includes('bus') || key.includes('coach') || key.includes('transit')) {
    return {
      title: `${safeTitle} Export India — 30/45/52 Seater Staff & School Buses`,
      description:
        'Export-ready new Indian buses (LHD & RHD): Tata Starbus, Ashok Leyland Viking, Tata Cityride, 30/45/52 seater staff & school buses shipped FOB Mundra/Nhava Sheva to Africa.',
      keywords: [
        'staff bus export india',
        'school bus export africa',
        '30 45 52 seater bus india',
        'tata starbus export',
        'ashok leyland viking bus price',
        'tata cityride export',
        'LHD RHD buses india',
      ],
      intro:
        'Factory-new Indian passenger, staff, and school buses in 30, 45, and 52-seater layouts—featuring Tata Starbus, Tata Cityride, and Ashok Leyland Viking coaches in tropicalized LHD and RHD export builds.',
      steeringNote: 'Custom seating (30/45/52 seats), A/C or Non-A/C, LHD & RHD export configurations',
    };
  }

  if (key.includes('machinery') || key.includes('equipment') || key.includes('heavy') || key.includes('construction')) {
    return {
      title: `${safeTitle} Export India — JCB Backhoe, Excavators & Loaders`,
      description:
        'Brand new Indian construction & earthmoving machinery for export to Africa: JCB backhoe loaders, wheel loaders, excavators & road rollers shipped FOB Mundra/Nhava Sheva.',
      keywords: [
        'jcb backhoe loader export india',
        'wheel loader export africa',
        'excavator supplier india',
        'road roller export india',
        'heavy equipment exporter india',
        'FOB Mundra machinery export',
      ],
      intro:
        'Export-ready heavy construction and road-building equipment sourced from India’s leading OEMs—including JCB backhoe loaders, wheel loaders, hydraulic excavators, and vibratory road rollers with Ro-Ro and Flat Rack shipping to Africa.',
      steeringNote: 'Supplied with OEM tool kits, tropical cooling specs & Pre-Shipment Inspection',
    };
  }

  if (key.includes('agri') || key.includes('tractor') || key.includes('farm')) {
    return {
      title: `${safeTitle} Export India — Mahindra, Swaraj & Sonalika Tractors`,
      description:
        'Wholesale Indian agricultural tractors & implements for export to Africa: brand new Mahindra, Swaraj & Sonalika 2WD/4WD tractors shipped containerized FOB Mundra/Nhava Sheva.',
      keywords: [
        'mahindra tractor export africa',
        'swaraj tractor export india',
        'sonalika tractor wholesale india',
        'tractor implements exporter india',
        'agricultural machinery export africa',
      ],
      intro:
        'Brand-new 2WD and 4WD agricultural tractors from Mahindra, Swaraj, and Sonalika paired with heavy-duty disc ploughs, harrows, trailers, and planters—optimized for high-cube container loading from Mundra and Nhava Sheva.',
      steeringNote: 'Containerized SKD/CBU shipping with matching agricultural implements',
    };
  }

  return {
    title: `${safeTitle} Exporter India — LHD & RHD Export Ready`,
    description: `Explore brand-new, export-ready ${safeTitle} supplied worldwide by NIK EXPORTS in LHD and RHD configurations FOB Mundra / Nhava Sheva with Pre-Shipment Inspection.`,
    keywords: [
      `${safeTitle.toLowerCase()} export india`,
      `${safeTitle.toLowerCase()} supplier africa`,
      'FOB Mundra Nhava Sheva export',
      'LHD RHD commercial vehicles',
    ],
    intro: `Browse brand-new, export-ready ${safeTitle} supplied directly from India to Africa and global markets with Pre-Shipment Inspection and FOB Mundra / Nhava Sheva or CIF port delivery.`,
    steeringNote: 'LHD & RHD export configurations available with FOB / CIF sea freight',
  };
}

export function inferVehicleBrand(productName = '') {
  const name = String(productName || '').toLowerCase();
  if (name.includes('tata')) return 'Tata Motors';
  if (name.includes('ashok leyland') || name.includes('leyland')) return 'Ashok Leyland';
  if (name.includes('eicher')) return 'Eicher';
  if (name.includes('mahindra')) return 'Mahindra';
  if (name.includes('jcb')) return 'JCB';
  if (name.includes('swaraj')) return 'Swaraj';
  if (name.includes('sonalika')) return 'Sonalika';
  if (name.includes('bharatbenz') || name.includes('bharat benz')) return 'BharatBenz';
  if (name.includes('isuzu')) return 'Isuzu';
  if (name.includes('force')) return 'Force Motors';
  if (name.includes('escorts') || name.includes('farmtrac') || name.includes('powertrac')) return 'Escorts';
  return 'NIK EXPORTS';
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildOrganizationSchema(settings = {}) {
  const baseUrl = getSiteBaseUrl();
  const sameAs = [
    settings?.socialLinks?.facebook || DEFAULT_SITE_SETTINGS.socialLinks.facebook,
    settings?.socialLinks?.instagram || DEFAULT_SITE_SETTINGS.socialLinks.instagram,
    settings?.socialLinks?.linkedin,
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'AutoDealer'],
    '@id': `${baseUrl}/#organization`,
    name: 'NIK EXPORTS',
    alternateName: 'Nik Exports India',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}${OG_IMAGE_PATH}`,
    description:
      settings?.aboutText?.replace(/SSG\s*Motors/gi, 'Nik Exports') ||
      DEFAULT_SEO_DESCRIPTION,
    email: settings?.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
    telephone: settings?.contactPhone || DEFAULT_SITE_SETTINGS.contactPhone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings?.address || DEFAULT_SITE_SETTINGS.address,
      addressLocality: 'New Delhi',
      addressCountry: 'IN',
    },
    areaServed: [
      'Nigeria',
      'Ghana',
      'Senegal',
      'Côte d’Ivoire',
      'Guinea',
      'Sierra Leone',
      'Democratic Republic of the Congo',
      'Cameroon',
      'Republic of the Congo',
      'Angola',
      'Kenya',
      'Uganda',
      'Tanzania',
      'Ethiopia',
      'Djibouti',
      'Zambia',
      'Mozambique',
      'Zimbabwe',
      'Malawi',
      'Africa',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: settings?.contactPhone || DEFAULT_SITE_SETTINGS.contactPhone,
        email: settings?.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
        availableLanguage: ['English', 'French', 'Portuguese', 'Arabic'],
      },
    ],
    sameAs,
  };
}

export function buildWebsiteSchema() {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: 'NIK EXPORTS',
    url: baseUrl,
    description: DEFAULT_SEO_DESCRIPTION,
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}

export function buildFaqSchema(faqItems = GLOBAL_FAQ_ITEMS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (faqItems || []).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items = []) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${baseUrl}${item.path}`,
    })),
  };
}

export function buildProductSchema(product, absoluteImage, baseUrl = getSiteBaseUrl()) {
  const brandName = inferVehicleBrand(product?.name);
  const additionalProperty = (product?.specifications || [])
    .filter((s) => s && s.label && s.value)
    .slice(0, 20)
    .map((s) => ({
      '@type': 'PropertyValue',
      name: String(s.label).trim(),
      value: String(s.value).trim(),
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description:
      product.description ||
      `Brand-new export-ready ${product.name} available in LHD & RHD configurations FOB Mundra / Nhava Sheva from NIK EXPORTS.`,
    image: absoluteImage,
    category: product.category?.title || 'Commercial Vehicles',
    itemCondition: 'https://schema.org/NewCondition',
    brand: {
      '@type': 'Brand',
      name: brandName,
    },
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
    offers: {
      '@type': 'Offer',
      url: `${baseUrl}/product/${product.slug}`,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      priceCurrency: 'USD',
      seller: {
        '@type': 'Organization',
        name: 'NIK EXPORTS',
        url: baseUrl,
      },
    },
  };
}
