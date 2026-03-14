import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb"; 

export async function GET(request, { params }) {
    const { slug } = await params;

    try {
        const client = await clientPromise;
        const db = client.db("cliplinks");
        const collection = db.collection("urls"); 

        const doc = await collection.findOne({ slug: slug });
        
        if (doc) {
            // Atomic increment for analytics
            await collection.updateOne(
                { slug: slug }, 
                { $inc: { clickCount: 1 } }  
            );
            
            let targetUrl = doc.url;
            // Prepend https if the user forgot it, otherwise redirect fails
            if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
                targetUrl = `https://${targetUrl}`; 
            }

            // In Route Handlers, you MUST return a NextResponse.redirect
            return NextResponse.redirect(new URL(targetUrl));

        } else {
            // Redirect to home if slug doesn't exist
            return NextResponse.redirect(new URL('/', request.url)); 
        }

    } catch (error) {
        console.error("Redirect error:", error);
        return NextResponse.redirect(new URL('/', request.url)); 
    }
}