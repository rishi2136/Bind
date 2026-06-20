
// import { connectDB } from "@/lib/mongodb";
// import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
    try{
        // await connectDB();
    
        return NextResponse.json({msg: "everything is up and running"})
        }    catch(error) {
            console.error(error)
        }
    
}