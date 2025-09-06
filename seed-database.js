const { execSync } = require('child_process');

try {
  console.log('🌱 Starting database seeding...');
  
  // Run the seed file
  execSync('npx ts-node db/seed.ts', { 
    stdio: 'inherit',
    cwd: process.cwd()
  });
  
  console.log('✅ Database seeded successfully!');
  console.log('🚀 Your e-commerce site now has sample products and users');
  console.log('📝 Test credentials:');
  console.log('   Admin: admin@example.com / 102938');
  console.log('   User: user@example.com / 123456');
  
} catch (error) {
  console.error('❌ Error seeding database:', error.message);
  process.exit(1);
}
