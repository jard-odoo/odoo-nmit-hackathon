const { PrismaClient } = require('@prisma/client');
const { hashSync } = require('bcrypt-ts-edge');

const sampleData = {
  users: [
    {
      name: 'Irene',
      email: 'admin@example.com',
      password: hashSync('102938', 10),
      role: 'admin'
    },
    {
      name: 'Jane',
      email: 'user@example.com',
      password: hashSync('123456', 10),
      role: 'user'
    },
  ],
  products: [
    {
      name: 'Polo Sporting Stretch Shirt',
      slug: 'polo-sporting-stretch-shirt',
      category: "Men's Dress Shirts",
      description: 'Classic Polo style with modern comfort',
      images: [
        '/images/sample-products/p1-1.jpg',
        '/images/sample-products/p1-2.jpg',
      ],
      price: 59.99,
      brand: 'Polo',
      rating: 4.5,
      numReviews: 10,
      stock: 5,
      isFeatured: true,
      banner: '/images/banner-1.jpg',
    },
    {
      name: 'Brooks Brothers Long Sleeved Shirt',
      slug: 'brooks-brothers-long-sleeved-shirt',
      category: "Men's Dress Shirts",
      description: 'Timeless style and premium comfort',
      images: [
        '/images/sample-products/p2-1.jpg',
        '/images/sample-products/p2-2.jpg',
      ],
      price: 85.9,
      brand: 'Brooks Brothers',
      rating: 4.2,
      numReviews: 8,
      stock: 10,
      isFeatured: true,
      banner: '/images/banner-2.jpg',
    },
    {
      name: 'Calvin Klein Casual Shirt',
      slug: 'calvin-klein-casual-shirt',
      category: "Men's Casual Shirts",
      description: 'Modern fit with premium fabric',
      images: [
        '/images/sample-products/p3-1.jpg',
        '/images/sample-products/p3-2.jpg',
      ],
      price: 45.99,
      brand: 'Calvin Klein',
      rating: 4.0,
      numReviews: 12,
      stock: 8,
      isFeatured: false,
      banner: '/images/banner-1.jpg',
    },
    {
      name: 'Tommy Hilfiger Classic Fit',
      slug: 'tommy-hilfiger-classic-fit',
      category: "Men's Dress Shirts",
      description: 'Timeless design with contemporary appeal',
      images: [
        '/images/sample-products/p4-1.jpg',
        '/images/sample-products/p4-2.jpg',
      ],
      price: 72.50,
      brand: 'Tommy Hilfiger',
      rating: 4.3,
      numReviews: 15,
      stock: 12,
      isFeatured: true,
      banner: '/images/banner-2.jpg',
    },
    {
      name: 'Ralph Lauren Oxford Shirt',
      slug: 'ralph-lauren-oxford-shirt',
      category: "Men's Casual Shirts",
      description: 'Classic Oxford weave in premium cotton',
      images: [
        '/images/sample-products/p5-1.jpg',
        '/images/sample-products/p5-2.jpg',
      ],
      price: 89.99,
      brand: 'Ralph Lauren',
      rating: 4.7,
      numReviews: 20,
      stock: 6,
      isFeatured: true,
      banner: '/images/banner-1.jpg',
    },
    {
      name: 'Hugo Boss Business Shirt',
      slug: 'hugo-boss-business-shirt',
      category: "Men's Dress Shirts",
      description: 'Professional elegance for the modern man',
      images: [
        '/images/sample-products/p6-1.jpg',
        '/images/sample-products/p6-2.jpg',
      ],
      price: 125.00,
      brand: 'Hugo Boss',
      rating: 4.6,
      numReviews: 18,
      stock: 4,
      isFeatured: false,
      banner: '/images/banner-2.jpg',
    }
  ]
};

async function main() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🌱 Starting database seeding...');
    
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.product.deleteMany();
    await prisma.account.deleteMany();
    await prisma.session.deleteMany();
    await prisma.verificationToken.deleteMany();
    await prisma.user.deleteMany();

    // Create users first
    console.log('👥 Creating users...');
    await prisma.user.createMany({ data: sampleData.users });
    
    // Get the admin user
    const adminUser = await prisma.user.findFirst({
      where: { role: 'admin' }
    });

    // Create products with sellerId
    console.log('📦 Creating products...');
    const productsWithSeller = sampleData.products.map(product => ({
      ...product,
      sellerId: adminUser?.id,
      condition: 'good',
      isActive: true
    }));
    
    await prisma.product.createMany({ data: productsWithSeller });

    console.log('✅ Database seeded successfully!');
    console.log('🚀 Your e-commerce site now has sample products and users');
    console.log('');
    console.log('📝 Test credentials:');
    console.log('   👑 Admin: admin@example.com / 102938');
    console.log('   👤 User: user@example.com / 123456');
    console.log('');
    console.log('🛒 Products added:');
    sampleData.products.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
    });
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
