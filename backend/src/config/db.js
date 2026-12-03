import mongoose from 'mongoose';

let isMongoConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('[DB] MONGODB_URI not set. Using local JSON persistence store.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });
    isMongoConnected = true;
    console.log('[DB] Connected to MongoDB.');
    return true;
  } catch (err) {
    isMongoConnected = false;
    console.warn(`[DB] MongoDB unavailable (${err.message}). Using local JSON persistence store for demo.`);
    return false;
  }
}

export function getDbMode() {
  return isMongoConnected ? 'mongodb' : 'json-store';
}
