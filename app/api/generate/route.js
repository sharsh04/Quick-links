import clientPromise from "../../../lib/mongodb"; 
import { NextResponse } from "next/server";

export async function POST(request) {
    const body = await request.json();

    const { url, slug } = body; 

    
    if (!url || !slug) {
        return NextResponse.json(
            { success: false, error: true, message: 'URL and short slug are required.' },
            { status: 400 }
        );
    }
    // ------------------

    try {
        const client = await clientPromise;
        const db = client.db("cliplinks"); 
        const collection = db.collection("urls"); 

    
        const doc = await collection.findOne({ slug: slug });
        if (doc) {
            return NextResponse.json(
                { success: false, error: true, message: `Slug '${slug}' already in use.` },
                { status: 409 }
            );
        }
          
        
        await collection.insertOne({
            url: url,
            slug: slug,
            createdAt: new Date(), 
            clickCount: 0, 
        });

        return NextResponse.json(
            { success: true, error: false, message: 'URL generated successfully.' },
            { status: 201 }
        );

    } catch (error) {
        console.error("API Error during URL generation:", error);
        return NextResponse.json(
            { success: false, error: true, message: 'Server failed to save URL.' },
            { status: 500 }
        );
    }
}