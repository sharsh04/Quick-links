import { MongoClient } from 'mongodb';

// Check if the MONGODB_URI is defined in .env.local
if (!process.env.MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

const uri = process.env.MONGODB_URI;
let client;
let clientPromise;


if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
        client = new MongoClient(uri);
        global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
} else {
    // In production, ensure the client is freshly connected but still reused.
    client = new MongoClient(uri);
    clientPromise = client.connect();
}

export default clientPromise;