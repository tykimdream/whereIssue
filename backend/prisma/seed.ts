import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not set');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const badges = [
  { code: 'FIRST_REPORT', name: '첫 제보', description: '첫 번째 재고 제보를 완료했습니다', category: 'GENERAL', threshold: 1 },
  { code: 'REPORTS_5', name: '제보 5회', description: '재고 제보를 5회 달성했습니다', category: 'MILESTONE', threshold: 5 },
  { code: 'REPORTS_10', name: '제보왕', description: '재고 제보를 10회 달성했습니다', category: 'MILESTONE', threshold: 10 },
  { code: 'REPORTS_25', name: '제보 마스터', description: '재고 제보를 25회 달성했습니다', category: 'MILESTONE', threshold: 25 },
  { code: 'REPORTS_50', name: '제보 레전드', description: '재고 제보를 50회 달성했습니다', category: 'MILESTONE', threshold: 50 },
  { code: 'STREAK_3', name: '3일 연속', description: '3일 연속 제보를 완료했습니다', category: 'STREAK', threshold: 3 },
  { code: 'STREAK_7', name: '7일 연속', description: '7일 연속 제보를 완료했습니다', category: 'STREAK', threshold: 7 },
  { code: 'STREAK_14', name: '2주 연속', description: '14일 연속 제보를 완료했습니다', category: 'STREAK', threshold: 14 },
  { code: 'STREAK_30', name: '한달 연속', description: '30일 연속 제보를 완료했습니다', category: 'STREAK', threshold: 30 },
  { code: 'MULTI_STORE', name: '매장 탐험가', description: '5개 이상의 서로 다른 매장에서 제보했습니다', category: 'SPECIAL', threshold: 5 },
];

const products = [
  {
    name: '두쫀쿠',
    slug: 'dujjoenku',
    description: 'SNS에서 폭발적 인기! 쫀득한 식감의 쿠키',
    category: '디저트',
    isTrending: true,
  },
  {
    name: '탕후루',
    slug: 'tanghuru',
    description: '달콤한 설탕 코팅 과일 간식',
    category: '디저트',
    isTrending: true,
  },
  {
    name: '크루아상',
    slug: 'croissant',
    description: '겉바속촉 수제 크루아상',
    category: '빵',
    isTrending: true,
  },
  {
    name: '약과',
    slug: 'yakgwa',
    description: '전통 한과의 현대적 재해석',
    category: '디저트',
    isTrending: true,
  },
  {
    name: '소금빵',
    slug: 'salt-bread',
    description: '짭짤한 버터 소금빵',
    category: '빵',
    isTrending: true,
  },
  {
    name: '마라탕후루',
    slug: 'mala-tanghuru',
    description: '매콤달콤 퓨전 탕후루',
    category: '디저트',
    isTrending: true,
  },
  {
    name: '뚱카롱',
    slug: 'ttungkaron',
    description: '통통한 뚱뚱이 마카롱',
    category: '디저트',
    isTrending: true,
  },
  {
    name: '흑당 버블티',
    slug: 'brown-sugar-bubble-tea',
    description: '흑당 시럽과 쫀득한 타피오카 펄',
    category: '음료',
    isTrending: false,
  },
  {
    name: '크림치즈 베이글',
    slug: 'cream-cheese-bagel',
    description: '쫄깃한 베이글에 크림치즈 듬뿍',
    category: '빵',
    isTrending: false,
  },
  {
    name: '마들렌',
    slug: 'madeleine',
    description: '버터향 가득한 프랑스식 마들렌',
    category: '디저트',
    isTrending: false,
  },
];

const stores = [
  {
    name: '카페 달콤',
    slug: 'cafe-dalkom',
    address: '서울 마포구 연남로 45',
    latitude: 37.5665,
    longitude: 126.9235,
    category: '카페',
    phone: '02-1234-5678',
  },
  {
    name: '베이크하우스',
    slug: 'bakehouse',
    address: '서울 강남구 역삼로 123',
    latitude: 37.4979,
    longitude: 127.0276,
    category: '베이커리',
    phone: '02-2345-6789',
  },
  {
    name: '디저트랩',
    slug: 'dessert-lab',
    address: '서울 성동구 성수이로 77',
    latitude: 37.5447,
    longitude: 127.0558,
    category: '디저트',
    phone: '02-3456-7890',
  },
  {
    name: '빵굼터',
    slug: 'bbangoomteo',
    address: '서울 용산구 이태원로 200',
    latitude: 37.5340,
    longitude: 126.9948,
    category: '베이커리',
    phone: '02-4567-8901',
  },
  {
    name: '카페 소소',
    slug: 'cafe-soso',
    address: '서울 서대문구 연세로 50',
    latitude: 37.5563,
    longitude: 126.9368,
    category: '카페',
  },
  {
    name: '달달베이커리',
    slug: 'daldal-bakery',
    address: '서울 송파구 올림픽로 300',
    latitude: 37.5152,
    longitude: 127.1030,
    category: '베이커리',
    phone: '02-5678-9012',
  },
  {
    name: '과자상점',
    slug: 'snack-shop',
    address: '서울 종로구 삼일대로 100',
    latitude: 37.5700,
    longitude: 126.9920,
    category: '분식',
  },
  {
    name: '마카롱하우스',
    slug: 'macaron-house',
    address: '서울 강서구 공항대로 500',
    latitude: 37.5590,
    longitude: 126.8350,
    category: '디저트',
    phone: '02-6789-0123',
  },
  {
    name: '오늘의빵',
    slug: 'todays-bread',
    address: '서울 관악구 관악로 150',
    latitude: 37.4784,
    longitude: 126.9516,
    category: '베이커리',
  },
  {
    name: '카페 안녕',
    slug: 'cafe-annyeong',
    address: '서울 동대문구 왕산로 80',
    latitude: 37.5744,
    longitude: 127.0396,
    category: '카페',
    phone: '02-7890-1234',
  },
  {
    name: '수제간식 공방',
    slug: 'handmade-snack',
    address: '서울 영등포구 여의대로 108',
    latitude: 37.5219,
    longitude: 126.9245,
    category: '디저트',
  },
  {
    name: '버터플라이',
    slug: 'butterfly-bakery',
    address: '서울 노원구 동일로 1000',
    latitude: 37.6544,
    longitude: 127.0565,
    category: '베이커리',
    phone: '02-8901-2345',
  },
  {
    name: '달빛카페',
    slug: 'moonlight-cafe',
    address: '서울 은평구 은평로 200',
    latitude: 37.6026,
    longitude: 126.9293,
    category: '카페',
  },
  {
    name: '행복한빵집',
    slug: 'happy-bakery',
    address: '서울 구로구 디지털로 288',
    latitude: 37.4847,
    longitude: 126.8961,
    category: '베이커리',
    phone: '02-9012-3456',
  },
  {
    name: '테이스트랩',
    slug: 'taste-lab',
    address: '서울 광진구 능동로 120',
    latitude: 37.5481,
    longitude: 127.0769,
    category: '디저트',
  },
];

async function main() {
  console.log('Seeding database...');

  // Clean existing data
  await prisma.userBadge.deleteMany();
  await prisma.userStreak.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.report.deleteMany();
  await prisma.storeProduct.deleteMany();
  await prisma.product.deleteMany();
  await prisma.store.deleteMany();

  // Create badges
  const createdBadges = await Promise.all(
    badges.map((b) => prisma.badge.create({ data: b })),
  );
  console.log(`Created ${createdBadges.length} badges`);

  // Create products
  const createdProducts = await Promise.all(
    products.map((p) => prisma.product.create({ data: p })),
  );
  console.log(`Created ${createdProducts.length} products`);

  // Create stores
  const createdStores = await Promise.all(
    stores.map((s) => prisma.store.create({ data: s })),
  );
  console.log(`Created ${createdStores.length} stores`);

  // Create store-product relations and sample reports
  const statuses = ['IN_STOCK', 'SOLD_OUT', 'UNKNOWN'] as const;
  let spCount = 0;
  let reportCount = 0;

  for (const store of createdStores) {
    // Each store carries 2-5 random products
    const numProducts = 2 + Math.floor(Math.random() * 4);
    const shuffled = [...createdProducts].sort(() => Math.random() - 0.5);
    const storeProducts = shuffled.slice(0, numProducts);

    for (const product of storeProducts) {
      const status = statuses[Math.floor(Math.random() * 2)]; // IN_STOCK or SOLD_OUT
      const sp = await prisma.storeProduct.create({
        data: {
          storeId: store.id,
          productId: product.id,
          status,
          lastReportedAt: new Date(
            Date.now() - Math.floor(Math.random() * 86400000 * 3),
          ),
        },
      });
      spCount++;

      // Create 1-3 reports for this store-product
      const numReports = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < numReports; i++) {
        await prisma.report.create({
          data: {
            storeProductId: sp.id,
            productId: product.id,
            storeId: store.id,
            status: statuses[Math.floor(Math.random() * 2)],
            comment:
              Math.random() > 0.5
                ? ['아직 많이 남았어요', '거의 다 팔렸어요', '오늘 입고됐어요', '재입고 예정이래요'][
                    Math.floor(Math.random() * 4)
                  ]
                : null,
            createdAt: new Date(
              Date.now() - Math.floor(Math.random() * 86400000 * 7),
            ),
          },
        });
        reportCount++;
      }
    }
  }

  console.log(`Created ${spCount} store-product relations`);
  console.log(`Created ${reportCount} reports`);
  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
