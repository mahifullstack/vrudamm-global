import mongoose from 'mongoose';

declare global {
  // eslint-disable-next-line no-var
  var _mongooseConnPromise: Promise<boolean> | undefined;
  // eslint-disable-next-line no-var
  var _isMongoConnected: boolean | undefined;
}

export async function connectDB(): Promise<boolean> {
  if (global._isMongoConnected && mongoose.connection.readyState === 1) {
    return true;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    if (global._isMongoConnected !== false) {
      console.warn('[DB] MONGODB_URI not set. Using local JSON persistence store.');
      global._isMongoConnected = false;
    }
    return false;
  }

  if (!global._mongooseConnPromise) {
    global._mongooseConnPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
      })
      .then(() => {
        global._isMongoConnected = true;
        console.log('[DB] Connected to MongoDB.');
        return true;
      })
      .catch((err: unknown) => {
        global._isMongoConnected = false;
        global._mongooseConnPromise = undefined;
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`[DB] MongoDB unavailable (${msg}). Using local JSON persistence store for demo.`);
        return false;
      });
  }

  return global._mongooseConnPromise;
}

export function getDbMode(): 'mongodb' | 'json-store' {
  return global._isMongoConnected && mongoose.connection.readyState === 1 ? 'mongodb' : 'json-store';
}
