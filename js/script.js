$(function () {
  const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
  const featuredCars = [
    { id: 'bmw-5', brand: 'BMW', model: '5 Series', year: 2025, fuel: 'Petrol', transmission: 'Automatic', engine: '2.0L Turbo', category: 'Luxury Cars', price: 25000000, hp: '258 hp', image: image('photo-1555215695-3004980ad54e'), features: ['Panoramic roof', 'Adaptive cruise', 'Premium audio'], safety: 'Multiple airbags, lane assistance, stability control', colors: 'Black Sapphire, Alpine White, Carbon Grey' },
    { id: 'audi-a6', brand: 'Audi', model: 'A6', year: 2025, fuel: 'Petrol', transmission: 'Automatic', engine: '2.0L TFSI', category: 'Luxury Cars', price: 22000000, hp: '245 hp', image: image('photo-1603584173870-7f23fdae1b7a'), features: ['Virtual cockpit', 'LED lighting', 'Quattro drive'], safety: 'Audi pre sense, multiple airbags, stability control', colors: 'Mythos Black, Glacier White, Daytona Grey' },
    { id: 'hyundai-tucson', brand: 'Hyundai', model: 'Tucson', year: 2025, fuel: 'Hybrid', transmission: 'Automatic', engine: '1.6L Turbo Hybrid', category: 'SUVs', price: 11500000, hp: '226 hp', image: image('photo-1519641471654-76ce0107ad1b'), features: ['Panoramic sunroof', 'Smart cruise', 'Wireless charging'], safety: 'Forward collision assist, blind-spot view, airbags', colors: 'Amazon Grey, White Cream, Phantom Black' },
    { id: 'kia-sportage', brand: 'Kia', model: 'Sportage', year: 2025, fuel: 'Petrol', transmission: 'Automatic', engine: '2.0L MPI', category: 'SUVs', price: 11000000, hp: '155 hp', image: image('photo-1533473359331-0135ef1b58bf'), features: ['Panoramic roof', 'Smart tailgate', 'Dual-zone climate'], safety: 'Electronic stability, hill assist, six airbags', colors: 'Gravity Grey, Snow White, Black' },
    { id: 'mg-hs', brand: 'MG', model: 'HS', year: 2025, fuel: 'Petrol', transmission: 'Automatic', engine: '1.5L Turbo', category: 'Family Cars', price: 9500000, hp: '160 hp', image: image('photo-1606152421802-db97b9c7a11b'), features: ['Panoramic roof', 'Power liftgate', '360-degree camera'], safety: 'Adaptive cruise, lane departure, six airbags', colors: 'Brighton Blue, Black, White' },
    { id: 'suzuki-swift', brand: 'Suzuki', model: 'Swift', year: 2025, fuel: 'Petrol', transmission: 'Automatic', engine: '1.2L', category: 'Hatchbacks', price: 4500000, hp: '82 hp', image: image('photo-1503376780353-7e6692767b70'), features: ['Touchscreen infotainment', 'Keyless entry', 'Cruise control'], safety: 'ABS, electronic stability, dual airbags', colors: 'Fire Red, Pearl White, Silver' },
    { id: 'jeep-wrangler', brand: 'Jeep', model: 'Wrangler', year: 2024, fuel: 'Petrol', transmission: 'Automatic', engine: '2.0L Turbo', category: 'Sports Cars', price: 38500000, hp: '270 hp', image: image('photo-1533139502658-0198f920d8e8'), features: ['Removable roof', '4x4 system', 'Off-road modes'], safety: 'Blind-spot monitoring, rear camera, airbags', colors: 'Granite Crystal, Black, Bright White' },
    { id: 'toyota-camry', brand: 'Toyota', model: 'Camry Hybrid', year: 2025, fuel: 'Hybrid', transmission: 'Automatic', engine: '2.5L Hybrid', category: 'Sedans', price: 18500000, hp: '225 hp', image: image('photo-1621007947382-bb3c3994e3fb'), features: ['Hybrid powertrain', 'Premium cabin', 'Smart entry'], safety: 'Toyota Safety Sense, airbags, rear camera', colors: 'Platinum White, Graphite, Black' },
    { id: 'mercedes-c', brand: 'Mercedes-Benz', model: 'C-Class', year: 2025, fuel: 'Petrol', transmission: 'Automatic', engine: '2.0L Turbo', category: 'Luxury Cars', price: 32500000, hp: '255 hp', image: image('photo-1618843479313-40f8afb4b4d8'), features: ['MBUX infotainment', 'Burmester audio', 'Ambient lighting'], safety: 'Active brake assist, attention assist, airbags', colors: 'Obsidian Black, Polar White, Graphite Grey' },
    { id: 'honda-civic', brand: 'Honda', model: 'Civic RS', year: 2025, fuel: 'Petrol', transmission: 'Automatic', engine: '1.5L Turbo', category: 'Sedans', price: 9500000, hp: '176 hp', image: image('photo-1552519507-da3b142c6e3d'), features: ['Honda Sensing', 'Wireless Apple CarPlay', 'Sunroof'], safety: 'Collision mitigation, lane keeping, airbags', colors: 'Meteoroid Grey, White, Crystal Black' },
    { id: 'bmw-ix', brand: 'BMW', model: 'iX', year: 2025, fuel: 'Electric', transmission: 'Automatic', engine: 'Dual electric motors', category: 'Electric Vehicles', price: 52000000, hp: '516 hp', image: image('photo-1617814076367-b759c7d7e738'), features: ['All-electric range', 'Curved display', 'Sky Lounge roof'], safety: 'Driving Assistant Professional, airbags, 360 camera', colors: 'Storm Bay, Black, Mineral White' }
  ];

  const modelCatalog = {
    BMW: [
      ['3 Series', 24000000, '2.0L Turbo', 'Petrol', 'Automatic', 'Sedans', '255 hp'], ['7 Series', 58000000, '3.0L Turbo', 'Petrol', 'Automatic', 'Luxury Cars', '375 hp'],
      ['X1', 17500000, '1.5L Turbo', 'Petrol', 'Automatic', 'SUVs', '134 hp'], ['X3', 28000000, '2.0L Turbo', 'Petrol', 'Automatic', 'SUVs', '248 hp'],
      ['X5', 45000000, '3.0L Turbo', 'Petrol', 'Automatic', 'SUVs', '375 hp'], ['X7', 62000000, '3.0L Turbo', 'Petrol', 'Automatic', 'Family Cars', '375 hp'],
      ['M2', 35000000, '3.0L Twin-Turbo', 'Petrol', 'Automatic', 'Sports Cars', '453 hp'], ['M3', 43000000, '3.0L Twin-Turbo', 'Petrol', 'Automatic', 'Sports Cars', '473 hp'],
      ['M4', 48000000, '3.0L Twin-Turbo', 'Petrol', 'Automatic', 'Sports Cars', '473 hp'], ['M5', 78000000, '4.4L V8 Hybrid', 'Hybrid', 'Automatic', 'Sports Cars', '717 hp']
    ],
    Audi: [
      ['A3', 10000000, '1.4L Turbo', 'Petrol', 'Automatic', 'Sedans', '150 hp'], ['A4', 18000000, '2.0L TFSI', 'Petrol', 'Automatic', 'Sedans', '201 hp'],
      ['A5', 22000000, '2.0L TFSI', 'Petrol', 'Automatic', 'Sports Cars', '261 hp'], ['A7', 32000000, '3.0L TFSI', 'Petrol', 'Automatic', 'Luxury Cars', '335 hp'],
      ['A8', 65000000, '3.0L TFSI', 'Petrol', 'Automatic', 'Luxury Cars', '335 hp'], ['Q3', 15000000, '1.4L TFSI', 'Petrol', 'Automatic', 'SUVs', '150 hp'],
      ['Q5', 24000000, '2.0L TFSI', 'Petrol', 'Automatic', 'SUVs', '261 hp'], ['Q7', 38000000, '3.0L TFSI', 'Petrol', 'Automatic', 'Family Cars', '335 hp'],
      ['Q8', 45000000, '3.0L TFSI', 'Petrol', 'Automatic', 'Luxury Cars', '335 hp'], ['e-tron GT', 65000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '469 hp'],
      ['RS 5', 43000000, '2.9L Twin-Turbo', 'Petrol', 'Automatic', 'Sports Cars', '444 hp']
    ],
    Hyundai: [
      ['Elantra', 8000000, '2.0L MPI', 'Petrol', 'Automatic', 'Sedans', '147 hp'], ['Sonata', 11000000, '2.5L MPI', 'Petrol', 'Automatic', 'Sedans', '191 hp'],
      ['Accent', 5000000, '1.5L MPI', 'Petrol', 'Automatic', 'Sedans', '115 hp'], ['Venue', 6000000, '1.6L MPI', 'Petrol', 'Automatic', 'SUVs', '121 hp'],
      ['Creta', 8000000, '1.5L MPI', 'Petrol', 'Automatic', 'SUVs', '115 hp'], ['Santa Fe', 18000000, '1.6L Turbo Hybrid', 'Hybrid', 'Automatic', 'Family Cars', '231 hp'],
      ['Palisade', 25000000, '3.8L V6', 'Petrol', 'Automatic', 'Family Cars', '291 hp'], ['Ioniq 5', 20000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '320 hp'],
      ['Ioniq 6', 19000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '320 hp'], ['Kona', 10000000, '1.6L Turbo Hybrid', 'Hybrid', 'Automatic', 'Hybrid Cars', '139 hp'],
      ['Santa Cruz', 12000000, '2.5L Turbo', 'Petrol', 'Automatic', 'Family Cars', '281 hp']
    ],
    Jeep: [
      ['Grand Cherokee', 40000000, '3.6L V6', 'Petrol', 'Automatic', 'SUVs', '293 hp'], ['Cherokee', 32000000, '2.0L Turbo', 'Petrol', 'Automatic', 'SUVs', '270 hp'],
      ['Compass', 21000000, '2.0L Turbo', 'Petrol', 'Automatic', 'SUVs', '200 hp'], ['Renegade', 16000000, '1.3L Turbo', 'Petrol', 'Automatic', 'SUVs', '177 hp'],
      ['Gladiator', 38000000, '3.6L V6', 'Petrol', 'Automatic', 'Sports Cars', '285 hp'], ['Wagoneer', 60000000, '3.0L Twin-Turbo', 'Petrol', 'Automatic', 'Family Cars', '420 hp'],
      ['Grand Wagoneer', 80000000, '3.0L Twin-Turbo', 'Petrol', 'Automatic', 'Luxury Cars', '510 hp'], ['Avenger', 16000000, 'Single electric motor', 'Electric', 'Automatic', 'Electric Vehicles', '154 hp'],
      ['Recon', 50000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '600 hp'], ['Wrangler 4xe', 42000000, '2.0L Plug-in Hybrid', 'Hybrid', 'Automatic', 'Hybrid Cars', '375 hp'],
      ['Compass 4xe', 25000000, '1.3L Plug-in Hybrid', 'Hybrid', 'Automatic', 'Hybrid Cars', '237 hp']
    ],
    Suzuki: [
      ['Alto', 2800000, '0.66L', 'Petrol', 'Automatic', 'Hatchbacks', '49 hp'], ['Cultus', 3800000, '1.0L', 'Petrol', 'Automatic', 'Hatchbacks', '67 hp'],
      ['Wagon R', 3400000, '1.0L', 'Petrol', 'Automatic', 'Hatchbacks', '67 hp'], ['Vitara', 8500000, '1.4L Boosterjet', 'Petrol', 'Automatic', 'SUVs', '138 hp'],
      ['Jimny', 9000000, '1.5L', 'Petrol', 'Automatic', 'SUVs', '101 hp'], ['Baleno', 4200000, '1.5L', 'Petrol', 'Automatic', 'Hatchbacks', '103 hp'],
      ['Ciaz', 6500000, '1.5L', 'Petrol', 'Automatic', 'Sedans', '103 hp'], ['Ertiga', 7500000, '1.5L', 'Petrol', 'Automatic', 'Family Cars', '103 hp'],
      ['Fronx', 7200000, '1.0L Boosterjet', 'Petrol', 'Automatic', 'SUVs', '99 hp'], ['S-Cross', 8500000, '1.4L Boosterjet', 'Hybrid', 'Automatic', 'Hybrid Cars', '127 hp'],
      ['Ignis', 5000000, '1.2L', 'Petrol', 'Automatic', 'Hatchbacks', '82 hp']
    ],
    Kia: [
      ['Picanto', 4200000, '1.2L MPI', 'Petrol', 'Automatic', 'Hatchbacks', '83 hp'], ['Stonic', 7500000, '1.0L Turbo', 'Petrol', 'Automatic', 'SUVs', '118 hp'],
      ['Seltos', 9500000, '1.6L MPI', 'Petrol', 'Automatic', 'SUVs', '121 hp'], ['Sorento', 22000000, '2.5L MPI', 'Petrol', 'Automatic', 'Family Cars', '191 hp'],
      ['Carnival', 26000000, '3.5L V6', 'Petrol', 'Automatic', 'Family Cars', '287 hp'], ['EV6', 24000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '320 hp'],
      ['EV9', 35000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '379 hp'], ['K5', 13000000, '2.5L MPI', 'Petrol', 'Automatic', 'Sedans', '191 hp'],
      ['K4', 10500000, '2.0L MPI', 'Petrol', 'Automatic', 'Sedans', '147 hp'], ['Niro', 12500000, '1.6L Hybrid', 'Hybrid', 'Automatic', 'Hybrid Cars', '139 hp'],
      ['Sonet', 6500000, '1.5L MPI', 'Petrol', 'Automatic', 'SUVs', '113 hp']
    ],
    MG: [
      ['ZS', 7800000, '1.5L MPI', 'Petrol', 'Automatic', 'SUVs', '112 hp'], ['ZS EV', 11000000, 'Single electric motor', 'Electric', 'Automatic', 'Electric Vehicles', '174 hp'],
      ['MG4 EV', 12500000, 'Single electric motor', 'Electric', 'Automatic', 'Electric Vehicles', '201 hp'], ['Cyberster', 38000000, 'Dual electric motors', 'Electric', 'Automatic', 'Sports Cars', '536 hp'],
      ['MG5', 6500000, '1.5L MPI', 'Petrol', 'Automatic', 'Sedans', '118 hp'], ['RX5', 10500000, '1.5L Turbo', 'Petrol', 'Automatic', 'SUVs', '171 hp'],
      ['One', 9800000, '1.5L Turbo', 'Petrol', 'Automatic', 'SUVs', '181 hp'], ['Marvel R', 21000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '288 hp'],
      ['Hector', 10500000, '1.5L Turbo', 'Petrol', 'Automatic', 'Family Cars', '141 hp'], ['Gloster', 19000000, '2.0L Twin-Turbo Diesel', 'Diesel', 'Automatic', 'Family Cars', '212 hp'],
      ['Comet EV', 5200000, 'Single electric motor', 'Electric', 'Automatic', 'Electric Vehicles', '41 hp']
    ],
    Toyota: [
      ['Corolla Altis', 8500000, '1.8L', 'Petrol', 'Automatic', 'Sedans', '138 hp'], ['Yaris', 5500000, '1.5L', 'Petrol', 'Automatic', 'Sedans', '105 hp'],
      ['Fortuner', 18500000, '2.8L Turbo Diesel', 'Diesel', 'Automatic', 'SUVs', '201 hp'], ['Hilux Revo', 14500000, '2.8L Turbo Diesel', 'Diesel', 'Automatic', 'Family Cars', '201 hp'],
      ['Land Cruiser', 75000000, '3.5L Twin-Turbo V6', 'Petrol', 'Automatic', 'Luxury Cars', '409 hp'], ['Land Cruiser Prado', 42000000, '2.8L Turbo Diesel', 'Diesel', 'Automatic', 'SUVs', '201 hp'],
      ['RAV4', 21000000, '2.5L Hybrid', 'Hybrid', 'Automatic', 'Hybrid Cars', '219 hp'], ['Highlander', 28500000, '2.5L Hybrid', 'Hybrid', 'Automatic', 'Family Cars', '243 hp'],
      ['Prius', 14500000, '2.0L Hybrid', 'Hybrid', 'Automatic', 'Hybrid Cars', '194 hp'], ['bZ4X', 22000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', ' AWD 214 hp'],
      ['Crown', 27500000, '2.5L Hybrid', 'Hybrid', 'Automatic', 'Luxury Cars', '236 hp']
    ],
    'Mercedes-Benz': [
      ['A-Class', 17000000, '1.3L Turbo', 'Petrol', 'Automatic', 'Hatchbacks', '163 hp'], ['E-Class', 36000000, '2.0L Turbo', 'Petrol', 'Automatic', 'Luxury Cars', '255 hp'],
      ['S-Class', 85000000, '3.0L Turbo', 'Petrol', 'Automatic', 'Luxury Cars', '442 hp'], ['GLA', 19000000, '1.3L Turbo', 'Petrol', 'Automatic', 'SUVs', '163 hp'],
      ['GLC', 33000000, '2.0L Turbo', 'Petrol', 'Automatic', 'SUVs', '255 hp'], ['GLE', 48000000, '3.0L Turbo', 'Petrol', 'Automatic', 'Family Cars', '375 hp'],
      ['GLS', 65000000, '3.0L Turbo', 'Petrol', 'Automatic', 'Luxury Cars', '375 hp'], ['G-Class', 95000000, '4.0L V8 Twin-Turbo', 'Petrol', 'Automatic', 'SUVs', '416 hp'],
      ['CLA', 22000000, '2.0L Turbo', 'Petrol', 'Automatic', 'Sports Cars', '221 hp'], ['EQE', 42000000, 'Single electric motor', 'Electric', 'Automatic', 'Electric Vehicles', '288 hp'],
      ['EQS', 72000000, 'Dual electric motors', 'Electric', 'Automatic', 'Electric Vehicles', '516 hp']
    ],
    Honda: [
      ['City', 5500000, '1.5L i-VTEC', 'Petrol', 'CVT', 'Sedans', '119 hp'], ['Accord', 18500000, '2.0L Hybrid', 'Hybrid', 'Automatic', 'Sedans', '204 hp'],
      ['HR-V', 8500000, '1.5L i-VTEC', 'Petrol', 'CVT', 'SUVs', '119 hp'], ['CR-V', 16500000, '1.5L Turbo', 'Petrol', 'CVT', 'Family Cars', '190 hp'],
      ['BR-V', 7500000, '1.5L i-VTEC', 'Petrol', 'CVT', 'Family Cars', '119 hp'], ['Pilot', 23000000, '3.5L V6', 'Petrol', 'Automatic', 'Family Cars', '285 hp'],
      ['Jazz', 5800000, '1.5L i-VTEC', 'Petrol', 'CVT', 'Hatchbacks', '119 hp'], ['ZR-V', 14000000, '2.0L Hybrid', 'Hybrid', 'Automatic', 'Hybrid Cars', '181 hp'],
      ['e:Ny1', 14500000, 'Single electric motor', 'Electric', 'Automatic', 'Electric Vehicles', '201 hp'], ['Odyssey', 22000000, '3.5L V6', 'Petrol', 'Automatic', 'Family Cars', '280 hp'],
      ['Ridgeline', 26000000, '3.5L V6', 'Petrol', 'Automatic', 'Sports Cars', '280 hp']
    ]
  };

  const catalogImageIds = [
    5158188, 36542646, 14024041, 25286593, 11439335, 164634, 7442982, 32667398, 5440443, 27703432, 33419693,
    12954631, 31867049, 16896042, 16896019, 5374428, 6781743, 17716173, 17169284, 37958112, 41390941, 12658597, 12313590,
    38427251, 13146421, 30256929, 19571256, 3264504, 18029637, 11197231, 14931691, 39073763, 34437417, 17720245,
    12721396, 12033000, 13536946, 37425467, 1409979, 33253286, 32438540, 6734227, 13903104, 39445391, 5876000, 12658619,
    8621747, 9137238, 30991493, 7385363, 29515562, 12446301, 5488732, 8586689, 32773507, 5484508, 15072149,
    16424656, 38763055, 5512002, 16775823, 14072772, 18720557, 35035526, 16161087, 30256932, 19573775,
    36472435, 7549113, 36985755, 5511988, 39070047, 17690357, 17359967, 33419679, 31524231, 35628933, 32560104,
    16040151, 16120583, 19200994, 15373105, 38287675, 18775760, 4928607, 28425857, 17716164, 9846046, 18006164,
    37916207, 21051433, 25617297, 39496132, 39496133, 12478849, 14765158, 18435520, 17716188, 7980888, 28470707,
    4928608, 29342211, 34298678, 40135881, 37263347, 41354598, 16925903, 18620587, 33356557
  ];
  let imageSeed = 0;
  const expandedCars = Object.entries(modelCatalog).flatMap(([brand, models], brandIndex) => models.map((spec, modelIndex) => {
    const [model, price, engine, fuel, transmission, category, hp] = spec;
    const year = 2024 + ((brandIndex + modelIndex) % 3);
    const imageId = catalogImageIds[imageSeed++];
    return {
      id: `catalog-${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${model.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      brand, model, year, price, engine, fuel, transmission, category, hp,
      image: `https://images.pexels.com/photos/${imageId}/pexels-photo-${imageId}.jpeg?auto=compress&cs=tinysrgb&w=900`,
      features: [`${model} infotainment system`, `${category} drive modes`, `${year} comfort package`],
      safety: `${brand} driver assistance, stability control and model-specific restraint systems`,
      colors: `Obsidian Black, ${brand} Signature Silver, ${model} Pearl White`
    };
  }));
  const cars = [...featuredCars, ...expandedCars];

  const brands = [
    { name: 'BMW', symbol: 'BMW' }, { name: 'Audi', symbol: 'AUDI' }, { name: 'Hyundai', symbol: 'HYUNDAI' }, { name: 'Jeep', symbol: 'JEEP' }, { name: 'Suzuki', symbol: 'SUZUKI' },
    { name: 'Kia', symbol: 'KIA' }, { name: 'MG', symbol: 'MG' }, { name: 'Toyota', symbol: 'TOYOTA' }, { name: 'Mercedes-Benz', symbol: 'MB' }, { name: 'Honda', symbol: 'HONDA' }
  ];
  const categories = [
    { name: 'Luxury Cars', image: image('photo-1503376780353-7e6692767b70') }, { name: 'Sports Cars', image: image('photo-1492144534655-ae79c964c9d7') },
    { name: 'SUVs', image: image('photo-1519641471654-76ce0107ad1b') }, { name: 'Sedans', image: image('photo-1621007947382-bb3c3994e3fb') },
    { name: 'Hatchbacks', image: image('photo-1552519507-da3b142c6e3d') }, { name: 'Electric Vehicles', image: image('photo-1617814076367-b759c7d7e738') },
    { name: 'Family Cars', image: image('photo-1606152421802-db97b9c7a11b') }, { name: 'Hybrid Cars', image: image('photo-1590362891991-f776e747a588') }
  ];
  const warranties = [
    ['BMW', 'A sample overview of manufacturer or seller warranty documentation for your selected vehicle.', 'Confirm remaining cover, service history and transfer eligibility.'],
    ['Audi', 'A sample guide to reviewing vehicle-specific warranty documents before purchase.', 'Ask about covered components, exclusions and approved servicing.'],
    ['Hyundai', 'Warranty terms may vary by model year, market and vehicle history.', 'Review the original booklet and confirm coverage in writing.'],
    ['Kia', 'A sample ownership guide; eligibility depends on the specific vehicle and its record.', 'Check transfer terms, service intervals and exclusions.'],
    ['Suzuki', 'Ask for current documentation and a vehicle-specific coverage review.', 'Confirm authorized service requirements and any prior claims.'],
    ['MG', 'Coverage details can vary. Review official paperwork for the exact vehicle.', 'Ask the seller to document remaining cover and conditions.'],
    ['Toyota', 'A sample reminder to verify the exact terms against official vehicle documents.', 'Confirm service record, market of origin and transfer conditions.']
  ];
  const gallery = [
    { title: 'Sculpted in motion', image: image('photo-1492144534655-ae79c964c9d7', 1400) }, { title: 'The city, after hours', image: image('photo-1503376780353-7e6692767b70') },
    { title: 'A more open road', image: image('photo-1533473359331-0135ef1b58bf') }, { title: 'Quiet luxury, considered', image: image('photo-1603584173870-7f23fdae1b7a') },
    { title: 'Crafted for the journey', image: image('photo-1504215680853-026ed2a45def') }, { title: 'A space to discover', image: image('photo-1562141961-b4d3f2a7f2f5') },
    { title: 'Ready for the long way', image: image('photo-1519641471654-76ce0107ad1b') }
  ];
  const faqs = [
    ['How can I purchase a car from Carrio Motors?', 'Browse the illustrative collection, then contact our team to discuss availability, vehicle details and next steps. Prices shown here are examples, not quotations.'],
    ['Which car brands are available?', 'The site features BMW, Audi, Hyundai, Jeep, Suzuki, Kia, MG, Toyota, Mercedes-Benz and Honda. The live inventory may differ; please enquire about a specific model.'],
    ['Do you offer car financing?', 'This website provides illustrative finance examples and a calculator. Actual finance is arranged subject to provider terms, current rates and approval.'],
    ['How can I calculate monthly installments?', 'Use the finance calculator to select a vehicle, down payment, duration and example annual rate. Results are estimates and exclude fees and taxes.'],
    ['Can I book a test drive?', 'Use the contact form and mention the car and your preferred time. This demo form does not deliver messages; contact details shown are editable examples.'],
    ['What warranty options are available?', 'Warranty coverage is vehicle-specific. Review the original documentation and confirm eligibility, exclusions and service conditions before purchase.'],
    ['Do you provide after-sales services?', 'The company overview describes service-center support as part of the experience. Ask the dealership to confirm the services available for a specific model and location.'],
    ['How can I locate your showrooms?', 'The location panel points to Karachi, Pakistan as a demo location. Please verify showroom locations and hours before visiting.'],
    ['Can I add multiple cars to my cart?', 'Yes. Add any number of vehicles to your shortlist, adjust quantities or remove items. Your demo shortlist is saved in this browser.'],
    ['What payment options are available?', 'Payment methods are not configured in this front-end demo. Confirm accepted methods and payment terms directly with the dealership.'],
    ['How can I contact customer support?', 'Use the demo phone number, email address or enquiry form shown on this page. Contact details are editable examples and forms are not delivered.'],
    ['Can I request information about a specific vehicle?', 'Yes. Use the vehicle detail view to start a test-drive enquiry, or reference the model in the contact form.']
  ];
  const formatPKR = value => `PKR ${Math.round(value || 0).toLocaleString('en-PK')}`;

  brands.forEach(brand => $('#brandGrid').append(`<button class="brand-item" type="button" data-brand="${brand.name}" aria-label="Explore ${brand.name}"><span class="brand-symbol">${brand.symbol}</span><span class="brand-name">${brand.name}</span><span class="brand-link">Explore brand <i class="fa-solid fa-arrow-right ms-1"></i></span></button>`));
  categories.forEach(category => $('#performanceGrid').append(`<article class="performance-card" data-category="${category.name}"><img src="${category.image}" alt="${category.name}" loading="lazy"><div class="performance-card-content"><h3>${category.name}</h3><button type="button">View cars <i class="fa-solid fa-arrow-right ms-1"></i></button></div></article>`));

  brands.forEach(brand => $('#brandFilter, #calcBrand').append(`<option value="${brand.name}">${brand.name}</option>`));
  [...new Set(cars.map(car => car.category))].forEach(category => $('#categoryFilter').append(`<option value="${category}">${category}</option>`));
  [...new Set(cars.map(car => car.fuel))].forEach(fuel => $('#fuelFilter').append(`<option value="${fuel}">${fuel}</option>`));

  function renderCars() {
    let shown = cars.filter(car => {
      const query = $('#carSearch').val().trim().toLowerCase();
      const priceRange = $('#priceFilter').val();
      const bounds = priceRange ? priceRange.split('-').map(Number) : null;
      return (!query || `${car.brand} ${car.model} ${car.category}`.toLowerCase().includes(query)) &&
        (!$('#brandFilter').val() || car.brand === $('#brandFilter').val()) &&
        (!$('#categoryFilter').val() || car.category === $('#categoryFilter').val()) &&
        (!$('#fuelFilter').val() || car.fuel === $('#fuelFilter').val()) &&
        (!bounds || (car.price >= bounds[0] && car.price <= bounds[1]));
    });
    if ($('#sortFilter').val() === 'low') shown.sort((a, b) => a.price - b.price);
    if ($('#sortFilter').val() === 'high') shown.sort((a, b) => b.price - a.price);
    $('#resultCount').text(`${shown.length} ${shown.length === 1 ? 'vehicle' : 'vehicles'}`);
    $('#carGrid').empty();
    $('#emptyState').toggleClass('d-none', shown.length > 0);
    shown.forEach(car => $('#carGrid').append(`<div class="col-md-6 col-xl-4"><article class="car-card"><div class="car-photo" data-details="${car.id}" tabindex="0" role="button" aria-label="View ${car.brand} ${car.model} details"><img src="${car.image}" alt="${car.year} ${car.brand} ${car.model}" loading="lazy"><span class="car-tag">${car.category}</span></div><div class="car-info"><span class="car-brand">${car.brand}</span><div class="car-title-row"><h3>${car.model}</h3><span class="car-year">MY ${car.year}</span></div><div class="car-specs"><span><i class="fa-solid fa-gas-pump"></i>${car.fuel}</span><span><i class="fa-solid fa-gears"></i>${car.transmission}</span><span><i class="fa-solid fa-engine"></i>${car.engine}</span></div><div class="car-price"><span class="price-label">Illustrative sample price</span>${formatPKR(car.price)}</div><div class="car-actions"><button class="btn btn-dark-outline" type="button" data-details="${car.id}">View details</button><button class="btn btn-gold" type="button" data-add="${car.id}"><i class="fa-solid fa-plus me-1"></i>Add to shortlist</button></div></div></article></div>`));
    $('#carGrid img').on('error', function () { this.src = image('photo-1492144534655-ae79c964c9d7'); });
  }
  renderCars();
  $('#carSearch, #brandFilter, #categoryFilter, #fuelFilter, #priceFilter, #sortFilter').on('input change', renderCars);
  $('#clearFilters').on('click', function () { $('#carSearch').val(''); $('#brandFilter, #categoryFilter, #fuelFilter, #priceFilter').val(''); $('#sortFilter').val('featured'); renderCars(); });
  $('#brandGrid').on('click', '[data-brand]', function () { $('#brandFilter').val($(this).data('brand')); renderCars(); $('#cars')[0].scrollIntoView({ behavior: 'smooth' }); });
  $('#performanceGrid').on('click', '.performance-card', function () { $('#categoryFilter').val($(this).data('category')); renderCars(); $('#cars')[0].scrollIntoView({ behavior: 'smooth' }); });

  const financeBrands = ['BMW', 'Audi', 'Hyundai', 'Kia', 'MG', 'Suzuki', 'Toyota'];
  financeBrands.forEach(brand => {
    const car = cars.find(item => item.brand === brand);
    if (!car) return;
    const down = car.price * .3;
    const monthly = ((car.price - down) * (1 + .18 * 3)) / 36;
    $('#financePlans').append(`<div class="col-md-6 col-xl-4"><article class="finance-plan"><img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy"><div class="finance-plan-content"><span>${car.brand} finance example</span><h3>${car.model}</h3><p>Vehicle ${formatPKR(car.price)} · 30% example down</p><p>36 months · Example from <strong>${formatPKR(monthly)}/mo</strong></p><button type="button" data-finance-car="${car.id}">Plan this vehicle <i class="fa-solid fa-arrow-right ms-1"></i></button></div></article></div>`);
  });
  $('#calcBrand').val('BMW');
  function populateCalcModels() {
    const brandCars = cars.filter(car => car.brand === $('#calcBrand').val());
    $('#calcModel').empty();
    brandCars.forEach(car => $('#calcModel').append(`<option value="${car.id}">${car.model}</option>`));
    syncCalculatorCar();
  }
  function syncCalculatorCar() {
    const car = cars.find(item => item.id === $('#calcModel').val());
    if (!car) return;
    $('#calcPrice').val(car.price);
    $('#applicationBrand').val(car.brand);
    $('#applicationModel').val(car.model);
    calculateFinance();
  }
  function calculateFinance() {
    const price = Number($('#calcPrice').val());
    const percentage = Number($('#downPayment').val());
    const months = Number($('#financeDuration').val());
    const annualRate = Number($('#interestRate').val());
    $('#downLabel').text(`${percentage}%`);
    if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 60) {
      $('#calcDownResult,#calcLoanResult,#calcMonthlyResult,#calcTotalResult').text('Enter valid values');
      return;
    }
    const down = price * percentage / 100;
    const principal = price - down;
    const monthlyRate = annualRate / 100 / 12;
    const monthly = monthlyRate ? principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months)) : principal / months;
    $('#calcDownResult').text(formatPKR(down));
    $('#calcLoanResult').text(formatPKR(principal));
    $('#calcMonthlyResult').text(formatPKR(monthly));
    $('#calcTotalResult').text(formatPKR(down + monthly * months));
  }
  populateCalcModels();
  $('#calcBrand').on('change', populateCalcModels);
  $('#calcModel').on('change', syncCalculatorCar);
  $('#calcPrice, #downPayment, #financeDuration, #interestRate').on('input change', calculateFinance);
  $('#financePlans').on('click', '[data-finance-car]', function () {
    const car = cars.find(item => item.id === $(this).data('finance-car'));
    $('#calcBrand').val(car.brand); populateCalcModels(); $('#calcModel').val(car.id); syncCalculatorCar();
    $('#financeCalculator')[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  warranties.forEach(([brand, overview, coverage], index) => {
    $('#warrantyGrid').append(`<div class="col-sm-6 col-lg-3"><article class="warranty-card"><div class="warranty-card-top"><h3>${brand}</h3><i class="fa-solid fa-shield-halved"></i></div><p>${overview}</p><ul><li><i class="fa-solid fa-check"></i>Review coverage documents</li><li><i class="fa-solid fa-check"></i>Confirm service conditions</li></ul><button type="button" data-warranty="${index}">Learn more <i class="fa-solid fa-arrow-right ms-1"></i></button></article></div>`);
  });
  $('#warrantyGrid').on('click', '[data-warranty]', function () {
    const [brand, overview, coverage] = warranties[$(this).data('warranty')];
    $('#warrantyModalTitle').text(`${brand} warranty overview`);
    $('#warrantyModalBody').html(`<p>${overview}</p><h3 class="detail-feature-title">Coverage highlights</h3><p>${coverage}</p><h3 class="detail-feature-title">Maintenance and conditions</h3><p>Review the official warranty booklet for mileage limits, scheduled maintenance, exclusions, prior claims and transfer conditions. Request written confirmation for the specific vehicle before purchase.</p><p class="form-hint">Sample information only. Not an official manufacturer warranty statement.</p>`);
    bootstrap.Modal.getOrCreateInstance('#warrantyModal').show();
  });

  gallery.forEach((item, index) => $('#galleryGrid').append(`<button type="button" class="gallery-item" data-gallery-index="${index}" aria-label="View ${item.title}"><img src="${item.image}" alt="${item.title}" loading="lazy"><span>${item.title}<i class="fa-solid fa-arrow-up-right-from-square"></i></span></button>`));
  let activeGallery = 0;
  function showGallery(index) {
    activeGallery = (index + gallery.length) % gallery.length;
    $('#galleryModalImage').attr({ src: gallery[activeGallery].image, alt: gallery[activeGallery].title });
    $('#galleryModalCaption').text(`${gallery[activeGallery].title}  ·  ${String(activeGallery + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`);
  }
  $('#galleryGrid').on('click', '[data-gallery-index]', function () { showGallery(Number($(this).data('gallery-index'))); bootstrap.Modal.getOrCreateInstance('#galleryModal').show(); });
  $('#galleryPrev').on('click', () => showGallery(activeGallery - 1));
  $('#galleryNext').on('click', () => showGallery(activeGallery + 1));

  const cartKey = 'carrio-motors-cart';
  let cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
  function saveCart() { localStorage.setItem(cartKey, JSON.stringify(cart)); renderCart(); }
  function renderCart() {
    const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    $('#cartCount').text(quantity);
    $('#cartItems').empty();
    $('#cartEmpty').toggleClass('d-none', cart.length > 0);
    $('#cartFooter').toggleClass('d-none', cart.length === 0);
    $('#cartTotal').text(formatPKR(total));
    cart.forEach(item => $('#cartItems').append(`<div class="cart-line"><img src="${item.image}" alt="${item.brand} ${item.model}"><div><h3>${item.brand} ${item.model}</h3><p>${formatPKR(item.price)} each</p><div class="quantity-control"><button type="button" data-quantity="-1" data-id="${item.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-id="${item.id}" aria-label="Increase quantity">+</button><button type="button" class="cart-remove" data-remove="${item.id}" aria-label="Remove ${item.model}"><i class="fa-regular fa-trash-can"></i></button></div></div><strong class="cart-line-price">${formatPKR(item.price * item.quantity)}</strong></div>`));
  }
  renderCart();
  function notify(message) { $('#toastMessage').text(message); bootstrap.Toast.getOrCreateInstance('#siteToast', { delay: 2600 }).show(); }
  function addToCart(carId) {
    const car = cars.find(item => item.id === carId);
    if (!car) return;
    const existing = cart.find(item => item.id === car.id);
    if (existing) existing.quantity += 1;
    else cart.push({ id: car.id, brand: car.brand, model: car.model, price: car.price, image: car.image, quantity: 1 });
    saveCart(); notify(`${car.brand} ${car.model} added to your shortlist.`);
  }
  $('#carGrid').on('click', '[data-add]', function () { addToCart($(this).data('add')); });
  $('#cartItems').on('click', '[data-quantity]', function () {
    const item = cart.find(entry => entry.id === $(this).data('id'));
    if (!item) return;
    item.quantity += Number($(this).data('quantity'));
    if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== item.id);
    saveCart();
  }).on('click', '[data-remove]', function () { cart = cart.filter(item => item.id !== $(this).data('remove')); saveCart(); });
  $('#clearCart').on('click', function () { cart = []; saveCart(); });
  $('#checkoutButton').on('click', function () {
    if (!cart.length) return;
    bootstrap.Offcanvas.getOrCreateInstance('#cartPanel').hide();
    $('#contactSubject').val('Vehicle enquiry from my Carrio shortlist');
    $('#contactMessage').val(`I would like to enquire about: ${cart.map(item => `${item.brand} ${item.model} (quantity ${item.quantity})`).join(', ')}. Please confirm availability and current pricing.`);
    $('#contact')[0].scrollIntoView({ behavior: 'smooth' });
    notify('Shortlist prepared. Please send an enquiry to continue.');
  });

  const carModal = bootstrap.Modal.getOrCreateInstance('#carModal');
  function showCarDetails(carId) {
    const car = cars.find(item => item.id === carId);
    if (!car) return;
    $('#carModalBody').html(`<div class="row g-4 align-items-start"><div class="col-lg-7"><img class="detail-photo" src="${car.image}" alt="${car.year} ${car.brand} ${car.model}"></div><div class="col-lg-5"><span class="car-brand">${car.brand} · ${car.year}</span><h2 class="detail-title" id="carModalTitle">${car.model}</h2><div class="detail-meta">${car.category} &nbsp; / &nbsp; Pakistan collection</div><p class="detail-price mt-3">${formatPKR(car.price)}</p><p class="form-hint">Illustrative sample display price, not an official quotation.</p><p class="detail-copy">A considered example from the Carrio Motors collection. Specifications are indicative and should be verified against the individual vehicle.</p><div class="detail-spec-grid"><div><span>Engine</span><strong>${car.engine}</strong></div><div><span>Power</span><strong>${car.hp}</strong></div><div><span>Fuel</span><strong>${car.fuel}</strong></div><div><span>Transmission</span><strong>${car.transmission}</strong></div><div><span>Year</span><strong>${car.year}</strong></div><div><span>Category</span><strong>${car.category}</strong></div></div><h3 class="detail-feature-title">Top features</h3><div class="detail-features">${car.features.map(feature => `<span>${feature}</span>`).join('')}</div><h3 class="detail-feature-title">Safety highlights</h3><p class="detail-copy">${car.safety}</p><h3 class="detail-feature-title">Available colors</h3><p class="detail-copy">${car.colors}</p><p class="detail-copy"><strong>Dealer location:</strong> Karachi, Pakistan (demo details).<br><strong>Warranty:</strong> Confirm vehicle-specific documentation and terms with the seller.</p><div class="d-flex flex-wrap gap-2 mt-4"><a href="#contact" class="btn btn-dark-outline" data-test-drive>Book a test drive</a><button class="btn btn-gold" type="button" data-modal-add="${car.id}"><i class="fa-solid fa-plus me-1"></i>Add to shortlist</button></div></div></div>`);
    carModal.show();
  }
  $('#carGrid').on('click', '[data-details]', function () { showCarDetails($(this).data('details')); });
  $('#carGrid').on('keydown', '[data-details][role="button"]', function (event) { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showCarDetails($(this).data('details')); } });
  $('#carModalBody').on('click', '[data-modal-add]', function () { addToCart($(this).data('modal-add')); });
  $('#carModalBody').on('click', '[data-test-drive]', function () { carModal.hide(); $('#contactSubject').val('Test drive enquiry'); $('#contactMessage').val(`I would like to arrange a test drive for ${$('#carModalTitle').text()}.`); });

  faqs.forEach(([question, answer], index) => $('#faqAccordion').append(`<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ${index ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${index}" aria-expanded="${index ? 'false' : 'true'}" aria-controls="faq${index}">${question}</button></h3><div id="faq${index}" class="accordion-collapse collapse ${index ? '' : 'show'}" data-bs-parent="#faqAccordion"><div class="accordion-body">${answer}</div></div></div>`));

  // jQuery AJAX uses a local custom transport so demo forms never contact a server.
  $.ajaxTransport('+*', function (options) {
    if (!options.url.startsWith('mock://')) return undefined;
    return { send: function (headers, complete) { setTimeout(function () { complete(200, 'OK', { text: JSON.stringify({ ok: true, message: 'Demo received in this browser session.' }) }, 'Content-Type: application/json'); }, 350); }, abort: function () {} };
  });
  function submitMockForm(form, feedback, successText) {
    const element = $(form)[0];
    if (!element.checkValidity()) {
      element.reportValidity();
      $(feedback).removeClass('success').addClass('error').text('Please complete the required fields with a valid email address.');
      return;
    }
    $(feedback).removeClass('success error').text('Preparing your demo enquiry…');
    const data = Object.fromEntries(new FormData(element).entries());
    $.ajax({ url: 'mock://local-form', method: 'POST', data: JSON.stringify(data), contentType: 'application/json', dataType: 'json' })
      .done(() => { $(feedback).removeClass('error').addClass('success').text(successText); element.reset(); })
      .fail(() => $(feedback).removeClass('success').addClass('error').text('The local demo response could not be prepared. Please try again.'));
  }
  $('#contactForm').on('submit', function (event) { event.preventDefault(); submitMockForm(this, '#contactFeedback', 'Demo message validated. It was not delivered to a dealership.'); });
  $('#financeForm').on('submit', function (event) { event.preventDefault(); submitMockForm(this, '#financeFeedback', 'Demo enquiry validated. No application was sent to a dealership.'); });
  $('#contactForm, #financeForm').on('reset', function () { const form = this; setTimeout(() => $(form).find('.form-feedback').empty().removeClass('success error'), 0); });
  $('#newsletterForm').on('submit', function (event) {
    event.preventDefault();
    const input = $('#newsletterEmail')[0];
    if (!input.checkValidity()) { input.reportValidity(); return; }
    $('#newsletterFeedback').text('Thanks. Newsletter sign-up is a front-end demo.');
    input.value = '';
  });
  $('[data-policy]').on('click', function (event) { event.preventDefault(); notify(`${$(this).data('policy')} details are not configured in this demo.`); });

  const heroSlides = [
    { title: 'DRIVE YOUR<br><em>DREAM.</em>', copy: 'Experience luxury, performance and innovation with Carrio Motors.' },
    { title: 'FIND YOUR<br><em>OWN ROAD.</em>', copy: 'A curated collection of remarkable cars, chosen for the way you move.' },
    { title: 'MAKE EVERY<br><em>MILE COUNT.</em>', copy: 'Thoughtful guidance for the beginning of your next great journey.' }
  ];
  let heroIndex = 0;
  function setHero(index) {
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    $('.hero-image').removeClass('is-active').eq(heroIndex).addClass('is-active');
    $('#heroTitle').html(heroSlides[heroIndex].title);
    $('#heroCopy').text(heroSlides[heroIndex].copy);
    $('#heroIndex').html(`${String(heroIndex + 1).padStart(2, '0')} <i></i> 03`);
  }
  let heroTimer = window.setInterval(() => setHero(heroIndex + 1), 6000);
  $('#heroPrev, #heroNext').on('click', function () { setHero(heroIndex + ($(this).attr('id') === 'heroNext' ? 1 : -1)); window.clearInterval(heroTimer); heroTimer = window.setInterval(() => setHero(heroIndex + 1), 6000); });

  const visitKey = 'carrio-motors-session-visited';
  let visits = Number(localStorage.getItem('carrio-motors-visits') || 0);
  if (!sessionStorage.getItem(visitKey)) { visits += 1; localStorage.setItem('carrio-motors-visits', visits); sessionStorage.setItem(visitKey, 'true'); }
  $('#visitorCount').text(visits.toLocaleString('en-PK'));
  function updateClock() {
    const now = new Date();
    const date = now.toLocaleDateString('en-PK', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
    const time = now.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    $('#tickerDate, .tickerDateClone').text(date);
    $('#tickerTime, .tickerTimeClone').text(time);
    $('.tickerLocationClone').text($('#tickerLocation').text());
  }
  updateClock(); window.setInterval(updateClock, 1000);
  if ('geolocation' in navigator) navigator.geolocation.getCurrentPosition(() => { $('#tickerLocation, .tickerLocationClone').text('Your area · Pakistan'); }, () => { $('#tickerLocation, .tickerLocationClone').text('Pakistan'); }, { timeout: 5000, maximumAge: 600000 });

  const statsObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const node = entry.target;
    const target = Number(node.dataset.stat);
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / 900, 1);
      node.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3))).toLocaleString('en-PK') + (target === 100 ? '%' : '+');
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick); statsObserver.unobserve(node);
  }), { threshold: .55 });
  document.querySelectorAll('[data-stat]').forEach(node => statsObserver.observe(node));

  const nav = document.getElementById('mainNav');
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      $('.nav-link').removeClass('active');
      $(`.nav-link[href="#${entry.target.id}"]`).addClass('active');
    }
  }), { rootMargin: '-25% 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => navObserver.observe(section));
  $('.mission-vision .mini-principle').eq(0).attr('id', 'mission');
  $('.mission-vision .mini-principle').eq(1).attr('id', 'vision');
  $('.why-section').attr('id', 'why-us');
  $(window).on('scroll', () => nav.classList.toggle('is-scrolled', window.scrollY > 15));
  $('.navbar-nav .nav-link').on('click', function () { $('.navbar-collapse').collapse('hide'); });
  $('img').on('error', function () { if (!this.dataset.fallback) { this.dataset.fallback = 'true'; this.src = image('photo-1492144534655-ae79c964c9d7'); } });
});