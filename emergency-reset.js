const { PrismaClient } = require('@prisma/client');
const { hashSync } = require('bcrypt-ts-edge');

// Emergency clean data with guaranteed working image paths
const emergencyData = {
  users: [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashSync('102938', 10),
      role: 'admin'
    },
    {
      name: 'Test User',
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
      banner: '/images/sample-products/p1-1.jpg', // Using product image as banner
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
      banner: '/images/sample-products/p2-1.jpg', // Using product image as banner
    },
    {
      name: 'Tommy Hilfiger Classic Fit Dress Shirt',
      slug: 'tommy-hilfiger-classic-fit-dress-shirt',
      category: "Men's Dress Shirts",
      description: 'A perfect blend of sophistication and comfort',
      images: [
        '/images/sample-products/p3-1.jpg',
        '/images/sample-products/p3-2.jpg',
      ],
      price: 99.95,
      brand: 'Tommy Hilfiger',
      rating: 4.9,
      numReviews: 3,
      stock: 0,
      isFeatured: false,
      banner: '/images/sample-products/p3-1.jpg',
    },
  ],
};

async function emergencyReset() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🚨 EMERGENCY DATABASE RESET');
    console.log('🗑️  Clearing all data...');
    
    // Clear everything
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.product.deleteMany();
    await prisma.account.deleteMany();
    await prisma.session.deleteMany();
    await prisma.verificationToken.deleteMany();
    await prisma.user.deleteMany();
    
    console.log('✅ Database cleared');
    console.log('📝 Inserting emergency data...');

    // Insert fresh data
    await prisma.user.createMany({ data: emergencyData.users });
    await prisma.product.createMany({ data: emergencyData.products });

    console.log('✅ Emergency data inserted successfully!');
    console.log('🚀 App should now work without image errors');
    console.log('📝 Test credentials:');
    console.log('   Admin: admin@example.com / 102938');
    console.log('   User: user@example.com / 123456');
    
  } catch (error) {
    console.error('❌ Emergency reset failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

emergencyReset()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
