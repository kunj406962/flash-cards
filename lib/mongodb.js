// this is the connection to the mongodb database
import mongoose from 'mongoose';

if (!process.env.MONGODB_URI) {
  throw new Error('Please add your Mongo URI to .env.local');
}

const MONGODB_URI = process.env.MONGODB_URI;

// global is used here to maintain a cached connection across hot reloads in development
let cached = global.mongoose;

// create a new cache object if none exists
if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

// function to connect to the database
async function connectDB() {
    // return the cached connection if it exists
    if (cached.conn) {
        return cached.conn;
    }

    // create a new connection if none exists
    if (!cached.promise) {
        const opts = {
        bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
        return mongoose;
        });
    }

    try {
        // wait for the connection to be established
        cached.conn = await cached.promise;
    } catch (e) {
        // reset the cache if the connection fails
        cached.promise = null;
        throw e;
        console.error("MongoDB connection error:", e);
    }

    return cached.conn;
}

export default connectDB;