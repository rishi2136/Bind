import mongoose from "mongoose";

// Read MongoDB connection string from environment variables
const MONGODB_URI = process.env.MONGODB_URI!;

// Stop the app if the database URL is missing
if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

// Shape of the cached mongoose connection object
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Extend the global object so TypeScript recognizes our cache
declare global {
  var mongooseCache: MongooseCache | undefined;
}

// Reuse an existing cache during hot reloads, or create a new one
const cached = global.mongooseCache || {
  conn: null,
  promise: null,
};

global.mongooseCache = cached;

export async function connectDB() {
  // Return the existing connection if already connected
  if (cached.conn) {
    console.log("connected with DB")
    return cached.conn;
  }

  // Create a connection only if one isn't already in progress
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI);
  }

  // Wait for the connection and store it for future requests
  cached.conn = await cached.promise;

  return cached.conn;
}