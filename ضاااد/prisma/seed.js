const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const content = {
    obligations: [
      {
        title: 'تصميم الموقع',
        heading: 'تصميم وتجربة المستخدم',
        bullets: [
          'تصميم واجهات متجاوبة RTL وملائمة للجوال',
          'تصميم صفحات المنتج وعربة التسوق ونموذج الدفع',
          'تسليم ملفات Figma وملفات تصدير الصور والمواصفات'
        ],
        actionPoint: 'تسليم تصميم مبدئي خلال 10 أيام، وانتهاء كامل خلال 4 أسابيع',
        timeframe: '4 أسابيع'
      },
      {
        title: 'البراندنج',
        heading: 'هوية مرئية متكاملة',
        bullets: [
          'شعار بدائل متعددة وصيغة SVG',
          'لوحة ألوان وخطوط وتطبيقات شعار',
          'دليل استخدام الهوية (Brand Guide)'
        ],
        actionPoint: 'تسليم شعار مبدئي خلال 7 أيام، ودليل الهوية خلال 2 أسبوع',
        timeframe: '2 أسبوع'
      }
    ]
  }

  await prisma.service.upsert({
    where: { slug: 'tasmeem-almawqia' },
    update: {},
    create: {
      slug: 'tasmeem-almawqia',
      title: 'تصميم الموقع',
      shortDesc: 'تصميم مواقع متجاوبة ومهيأة للبيع والترويج',
      content
    }
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
