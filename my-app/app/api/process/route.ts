import { NextResponse } from "next/server";

export async function POST(req:Request){
    try{
        const {url} = await req.json();

        if (!url) {
        return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

    }catch(error:any){
        NextResponse.json({
            message:error.message,
            status:500
        })
    }
}