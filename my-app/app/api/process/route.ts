import { NextResponse } from "next/server";

export async function POST(req:Request){
    try{

    }catch(error:any){
        NextResponse.json({
            message:error.message,
            status:500
        })
    }
}