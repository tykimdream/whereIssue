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
    name: '런던 베이글 뮤지엄 안국점',
    slug: 'london-bagel-museum-anguk',
    address: '서울 종로구 북촌로4길 20',
    latitude: 37.5797,
    longitude: 126.9855,
    category: '베이커리',
  },
  {
    name: '어니언 성수',
    slug: 'onion-seongsu',
    address: '서울 성동구 아차산로9길 8',
    latitude: 37.5446,
    longitude: 127.0557,
    category: '카페',
    phone: '070-4353-3238',
  },
  {
    name: '노티드 청담',
    slug: 'knotted-cheongdam',
    address: '서울 강남구 도산대로53길 15',
    latitude: 37.5234,
    longitude: 127.0418,
    category: '디저트',
    phone: '0507-8860-9377',
  },
  {
    name: '밀도',
    slug: 'mildo',
    address: '서울 성동구 왕십리로 96',
    latitude: 37.5480,
    longitude: 127.0414,
    category: '베이커리',
    phone: '02-497-5050',
  },
  {
    name: '아우어베이커리 도산본점',
    slug: 'our-bakery-dosan',
    address: '서울 강남구 도산대로45길 10-11',
    latitude: 37.5213,
    longitude: 127.0370,
    category: '베이커리',
    phone: '02-545-5556',
  },
  {
    name: '태극당',
    slug: 'taegeukdang',
    address: '서울 중구 동호로24길 7',
    latitude: 37.5586,
    longitude: 127.0058,
    category: '베이커리',
    phone: '02-2279-3152',
  },
  {
    name: '카페 레이어드 안국',
    slug: 'cafe-layered-anguk',
    address: '서울 종로구 북촌로2길 2-3',
    latitude: 37.5787,
    longitude: 126.9843,
    category: '카페',
  },
  {
    name: '블루보틀 삼청',
    slug: 'bluebottle-samcheong',
    address: '서울 종로구 북촌로5길 76',
    latitude: 37.5825,
    longitude: 126.9828,
    category: '카페',
  },
  {
    name: '버터풀앤크리멀러스 압구정',
    slug: 'butterful-apgujeong',
    address: '서울 강남구 언주로172길 59',
    latitude: 37.5263,
    longitude: 127.0385,
    category: '베이커리',
    phone: '02-518-2223',
  },
  {
    name: '망원동티라미수',
    slug: 'mangwon-tiramisu',
    address: '서울 마포구 포은로 87',
    latitude: 37.5567,
    longitude: 126.9098,
    category: '디저트',
  },
  {
    name: '카멜커피 성수',
    slug: 'camel-coffee-seongsu',
    address: '서울 성동구 성덕정19길 6',
    latitude: 37.5441,
    longitude: 127.0564,
    category: '카페',
  },
  {
    name: '카멜커피 연남',
    slug: 'camel-coffee-yeonnam',
    address: '서울 마포구 동교로51길 111-6',
    latitude: 37.5631,
    longitude: 126.9248,
    category: '카페',
  },
  {
    name: '나이스웨더 가로수길',
    slug: 'niceweather-garosu',
    address: '서울 강남구 강남대로162길 35',
    latitude: 37.5185,
    longitude: 127.0234,
    category: '카페',
    phone: '02-547-0073',
  },
  {
    name: '어니언 안국',
    slug: 'onion-anguk',
    address: '서울 종로구 계동길 5',
    latitude: 37.5793,
    longitude: 126.9863,
    category: '카페',
    phone: '070-7543-2123',
  },
  {
    name: '카페 레이어드 연남',
    slug: 'cafe-layered-yeonnam',
    address: '서울 마포구 성미산로 161-4',
    latitude: 37.5632,
    longitude: 126.9220,
    category: '카페',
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
  const statuses = ['IN_STOCK', 'SOLD_OUT'] as const;
  const quantities = ['HIGH', 'LOW', 'UNKNOWN'] as const;
  const comments = [
    '오픈 직후 방문, 아직 많이 남아있어요!',
    '점심 지나니 거의 다 팔렸어요',
    '오늘 오전에 입고됐대요',
    '내일 재입고 예정이래요',
    '웨이팅 20분 정도 걸렸어요',
    '3시쯤 갔는데 마지막 몇 개 남았어요',
    '완전 품절… 다음에 다시 가야겠어요',
    '주말이라 사람 엄청 많았어요',
    '평일 오전이 제일 여유로워요',
    '인스타에서 보고 갔는데 진짜 맛있어요',
  ];
  let spCount = 0;
  let reportCount = 0;

  for (const store of createdStores) {
    // Each store carries 3-6 random products
    const numProducts = 3 + Math.floor(Math.random() * 4);
    const shuffled = [...createdProducts].sort(() => Math.random() - 0.5);
    const storeProducts = shuffled.slice(0, numProducts);

    for (const product of storeProducts) {
      const status = statuses[Math.floor(Math.random() * 2)];
      const quantity = status === 'IN_STOCK' ? quantities[Math.floor(Math.random() * 3)] : 'UNKNOWN';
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

      // Create 1-4 reports for this store-product
      const numReports = 1 + Math.floor(Math.random() * 4);
      for (let i = 0; i < numReports; i++) {
        const rStatus = statuses[Math.floor(Math.random() * 2)];
        const rQuantity = rStatus === 'IN_STOCK' ? quantities[Math.floor(Math.random() * 3)] : 'UNKNOWN';
        await prisma.report.create({
          data: {
            storeProductId: sp.id,
            productId: product.id,
            storeId: store.id,
            status: rStatus,
            quantity: rQuantity,
            comment:
              Math.random() > 0.4
                ? comments[Math.floor(Math.random() * comments.length)]
                : null,
            createdAt: new Date(
              Date.now() - Math.floor(Math.random() * 86400000 * 14),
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
