import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.service.createMany({
    data: [
      {
        title: 'Mirror Booth',
        description: 'Interactive photo experience with instant prints and digital sharing',
        defaultPrice: 500,
      },
      {
        title: '360° Photobooth',
        description: 'Capture stunning slow-motion 360° videos that wow your guests',
        defaultPrice: 700,
      },
      {
        title: 'Dancing on Clouds',
        description: 'Low-lying fog effect for magical atmosphere',
        defaultPrice: 300,
      },
      {
        title: 'Spotlight',
        description: 'Professional lighting for special moments',
        defaultPrice: 200,
      },
      {
        title: 'Sparks Machine',
        description: 'Cold spark effects for entrances',
        defaultPrice: 400,
      },
      {
        title: 'DJ & MC Services',
        description: 'Full entertainment package',
        defaultPrice: 1200,
      },
      {
        title: 'Exotic Car Rental',
        description: 'Luxury car display or photoshoot',
        defaultPrice: 800,
      },
    ],
    skipDuplicates: true,
  })

  console.log('✅ Services seeded')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
