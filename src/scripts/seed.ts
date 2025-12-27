import 'dotenv/config';
import { connectDB, runSeeders } from '@organizasyon/meeting-nanaman-app-backend';

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await connectDB();
    
    console.log('Running seeders...');
    await runSeeders();
    
    console.log('Seeders completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error running seeders:', error);
    process.exit(1);
  }
}

seedDatabase();