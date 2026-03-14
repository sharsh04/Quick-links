import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function DELETE(request) {
    const { slug } = await request.json();

    try {
        const client = await clientPromise;
        const db = client.db("cliplinks");
        const result = await db.collection("urls").deleteOne({ slug: slug });

        if (result.deletedCount === 1) {
            return NextResponse.json({ success: true, message: "Link deleted" });
        } else {
            return NextResponse.json({ success: false, message: "Link not found" }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}