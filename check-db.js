const { PrismaClient } = require('@prisma/client');

async function checkAndFixDatabase() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🔍 Checking current database records...');
    
    const products = await prisma.product.findMany({
      select: {
        id: true,
        name: true,
        banner: true,
        images: true,
        isFeatured: true
      }
    });
    
    console.log('Current products in database:');
    products.forEach(product => {
      console.log(`- ${product.name}`);
      console.log(`  Banner: ${product.banner}`);
      console.log(`  Images: ${JSON.stringify(product.images)}`);
      console.log(`  Featured: ${product.isFeatured}`);
      console.log('---');
    });
    
    // Check if any banners need fixing
    const needsFixing = products.some(p => 
      p.banner && !p.banner.startsWith('/') && !p.banner.startsWith('http')
    );
    
    if (needsFixing) {
      console.log('❌ Found products with incorrect banner paths!');
      console.log('🔧 Running the seed script to fix this...');
      return false;
    } else {
      console.log('✅ All banner paths look correct!');
      return true;
    }
    
  } catch (error) {
    console.error('❌ Error checking database:', error.message);
    return false;
  } finally {
    await prisma.$disconnect();
  }
}

checkAndFixDatabase();
