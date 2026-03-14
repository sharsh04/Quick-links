import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db("cliplinks");
        // Fetch all links, sorted by most recent first
        const links = await db.collection("urls").find({}).sort({ createdAt: -1 }).toArray();

        return NextResponse.json({ success: true, links });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}