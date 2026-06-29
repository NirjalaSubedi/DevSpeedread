import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { url } = await req.json();

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        const sampleTextToSummarize = `Next.js is a powerful React framework that enables developers to build full-stack web applications by extending the latest React features. It integrates powerful asynchronous route handlers, server components, and native optimization tools. Utilizing global environment variables inside server-side actions secures proprietary tokens, preventing credential leaks onto the client-side bundle. This structural design enables massive capability scaling within short execution cycles.`;

        const hfResponse = await fetch(
            'https://api-inference.huggingface.co/models/facebook/bart-large-cnn',
            {
                headers: { 
                    Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                method: 'POST',
                body: JSON.stringify({ inputs: sampleTextToSummarize }),
            }
        );

        const result = await hfResponse.json();

        if (result.error && result.estimated_time) {
            return NextResponse.json({ 
                error: 'AI Model is warming up on cloud. Please try again in 5-10 seconds.' 
            }, { status: 503 });
        }

        const realSummary = result[0]?.summary_text || "Could not generate insights from the text.";

        return NextResponse.json({ summary: realSummary });

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}