import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";

cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET() {
    try {
        const result = await cloudinary.api.resources({
            type: "upload",
            prefix: "",
            max_results: 100,
        });

        return NextResponse.json({ images: result.resources });
    } catch (error) {
        console.error(" Cloudinary Error:", error);
        return NextResponse.json(
            { error: error.message || "error" },
            { status: 500 }
        );
    }
}
