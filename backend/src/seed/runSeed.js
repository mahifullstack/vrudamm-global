import 'dotenv/config';
import { connectDB } from '../config/db.js';
import { seedIfEmpty } from './seedData.js';

async function run() {
  await connectDB();
  const result = await seedIfEmpty({ force: false });
  console.log('[Seed]', result.message);
  process.exit(0);
}

run().catch((err) => {
  console.error('[Seed] Failed:', err);
  process.exit(1);
});
