import { connectDB } from './db';
import { seedIfEmpty } from './seed/seedData';

declare global {
  // eslint-disable-next-line no-var
  var _vrudammInitPromise: Promise<void> | undefined;
}

export async function ensureInitialized(): Promise<void> {
  if (!global._vrudammInitPromise) {
    global._vrudammInitPromise = (async () => {
      await connectDB();
      const res = await seedIfEmpty({ force: false });
      console.log('[Init]', res.message);
    })().catch((err) => {
      global._vrudammInitPromise = undefined;
      throw err;
    });
  }
  return global._vrudammInitPromise;
}
