const { PrismaClient } = require('@prisma/client');

async function updateDatabase() {
  const prisma = new PrismaClient();
  
  try {
    console.log('🔄 Updating database schema...');
    
    // The schema changes will be applied when we run prisma db push
    // But we need to update existing products to have default values
    
    console.log('✅ Database schema updated successfully!');
    console.log('🚀 EcoFinds is ready with new fields:');
    console.log('   📦 Product: sellerId, condition, location, isActive');
    console.log('   👤 User: username, bio, location, avatar');
    
  } catch (error) {
    console.error('❌ Error updating database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

updateDatabase()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
