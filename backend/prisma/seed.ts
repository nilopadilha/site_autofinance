import { PrismaClient, VehicleStatus } from '@prisma/client';

const prisma = new PrismaClient();

const vehicles = [
  {
    make: 'Toyota',
    model: 'Hilux SRX 2.8 4x4',
    year: 2022,
    price: 285000,
    mileage: 45000,
    fuelType: 'Diesel',
    transmission: 'Automático',
    color: 'Branco Pérola',
    description: 'Excelente estado de conservação, único dono. Pneus novos e revisões na concessionária.',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1605810731671-5079a40879de?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'Picape',
    location: 'São Paulo, SP',
    highlights: ['Único dono', 'Revisões na concessionária'],
  },
  {
    make: 'Nissan',
    model: 'Frontier Attack 2.3 4x4',
    year: 2021,
    price: 195000,
    mileage: 62000,
    fuelType: 'Diesel',
    transmission: 'Automático',
    color: 'Preto Premium',
    description: 'Caminhonete robusta, pronta para o trabalho e passeio. Capota marítima inclusa.',
    images: [
      'https://images.unsplash.com/photo-1594246061329-88339c09d5be?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1520633418181-424d8fbb725a?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'Picape',
    location: 'Campinas, SP',
    highlights: ['Capota marítima', 'IPVA pago'],
  },
  {
    make: 'Volkswagen',
    model: 'Gol 1.0 MPI',
    year: 2019,
    price: 49900,
    mileage: 85000,
    fuelType: 'Flex',
    transmission: 'Manual',
    color: 'Prata Sirius',
    description: 'Veículo muito econômico, ótimo para o dia a dia. IPVA pago e documentação em dia.',
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c3b4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1560641217-1f48fa24075b?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'Hatch',
    location: 'São Paulo, SP',
    highlights: ['Baixo consumo'],
  },
  {
    make: 'Fiat',
    model: 'Palio 1.4 Attractive',
    year: 2015,
    price: 38500,
    mileage: 112000,
    fuelType: 'Flex',
    transmission: 'Manual',
    color: 'Vermelho Alpine',
    description: 'Veículo completo e revisado. Ideal para quem busca um hatch confiável e espaçoso.',
    images: [
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'Hatch',
    location: 'Guarulhos, SP',
    highlights: ['Revisado'],
  },
  {
    make: 'Peugeot',
    model: '208 Griffe 1.6',
    year: 2021,
    price: 72000,
    mileage: 38000,
    fuelType: 'Flex',
    transmission: 'Automático',
    color: 'Preto Perla Nera',
    description: 'Design europeu inconfundível. Teto panorâmico, faróis em LED e painel i-Cockpit.',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1553440569-bfc1015e5c56?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'Hatch',
    location: 'São Paulo, SP',
    highlights: ['Teto panorâmico'],
  },
  {
    make: 'Jeep',
    model: 'Compass Limited 2.0 Diesel',
    year: 2023,
    price: 189900,
    mileage: 22000,
    fuelType: 'Diesel',
    transmission: 'Automático',
    color: 'Cinza Grafite',
    description: 'SUV completo com tração 4x4, bancos em couro e central multimídia de 10". Estado de zero.',
    images: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1606016159991-8b5d5c1e5ef1?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'SUV',
    location: 'São Paulo, SP',
    highlights: ['4x4', 'Bancos em couro'],
  },
  {
    make: 'Honda',
    model: 'Civic Touring 1.5 Turbo',
    year: 2022,
    price: 152000,
    mileage: 31000,
    fuelType: 'Flex',
    transmission: 'Automático',
    color: 'Branco Taffeta',
    description: 'Sedã esportivo com acabamento premium, piloto automático adaptativo e teto solar.',
    images: [
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617469767053-8f35aaa39e2a?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.RESERVED,
    bodyType: 'Sedan',
    location: 'Santo André, SP',
    highlights: ['Teto solar'],
  },
  {
    make: 'Toyota',
    model: 'Corolla XEi 2.0 Flex',
    year: 2021,
    price: 118000,
    mileage: 41000,
    fuelType: 'Flex',
    transmission: 'Automático',
    color: 'Prata Ice',
    description: 'Confiabilidade Toyota com baixíssimo custo de manutenção. Único dono, todas as revisões em dia.',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'Sedan',
    location: 'São Bernardo do Campo, SP',
    highlights: ['Único dono'],
  },
  {
    make: 'BMW',
    model: '320i M Sport GP',
    year: 2023,
    price: 268000,
    mileage: 12000,
    fuelType: 'Gasolina',
    transmission: 'Automático',
    color: 'Azul San Marino',
    description: 'Pacote M Sport, rodas de 19", bancos esportivos e garantia de fábrica vigente.',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&q=80&w=800',
    ],
    status: VehicleStatus.AVAILABLE,
    bodyType: 'Premium',
    location: 'São Paulo, SP',
    highlights: ['Garantia de fábrica', 'Pacote M Sport'],
  },
];

async function main() {
  const existing = await prisma.vehicle.count();
  if (existing > 0) {
    console.log(`Banco já possui ${existing} veículo(s). Seed ignorado.`);
    return;
  }

  await prisma.vehicle.createMany({ data: vehicles });
  console.log(`Seed concluído: ${vehicles.length} veículos inseridos.`);
}

main()
  .catch((err) => {
    console.error('Erro ao rodar o seed:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
