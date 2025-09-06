const { PrismaClient } = require('@prisma/client');

async function fixImagePaths() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🔧 Fixing image paths in database...');
    
    // Get all products
    const products = await prisma.product.findMany();
    
    for (const product of products) {
      let needsUpdate = false;
      const updates = {};
      
      // Fix banner path
      if (product.banner && !product.banner.startsWith('/') && !product.banner.startsWith('http')) {
        updates.banner = `/images/${product.banner}`;
        needsUpdate = true;
        console.log(`Fixing banner for ${product.name}: ${product.banner} -> ${updates.banner}`);
      }
      
      // Fix image paths
      if (product.images && product.images.length > 0) {
        const fixedImages = product.images.map(img => {
          if (!img.startsWith('/') && !img.startsWith('http')) {
            return `/images/${img}`;
          }
          return img;
        });
        
        if (JSON.stringify(fixedImages) !== JSON.stringify(product.images)) {
          updates.images = fixedImages;
          needsUpdate = true;
          console.log(`Fixing images for ${product.name}`);
        }
      }
      
      // Update if needed
      if (needsUpdate) {
        await prisma.product.update({
          where: { id: product.id },
          data: updates
        });
        console.log(`✅ Updated ${product.name}`);
      }
    }
    
    console.log('✅ All image paths have been fixed!');
    
  } catch (error) {
    console.error('❌ Error fixing image paths:', error);
  } finally {
    await prisma.$disconnect();
  }
}

fixImagePaths();
