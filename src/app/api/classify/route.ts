
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY!
);

export async function POST(request: Request) {
    try {
        const { description } = await request.json();

        if (!description || !description.trim()) {
            return NextResponse.json(
                { error: "Description is required." },
                { status: 400 }
            );
        }

        const model = genAI.getGenerativeModel({
            model: "gemini-3.5-flash-lite",
            generationConfig: {
                responseMimeType: "application/json",
            },
        });

        const result = await model.generateContent(`
      Analyse this civic issue report:

      "${description}"

      Return JSON with:
      - category: one of road, waste, lighting, water, drainage, other
      - priority: high, medium, or low
      - summary: a short summary of the issue.

      Only return valid JSON.
    `);

        const aiResult = JSON.parse(result.response.text());

        const categories = [
            "road", "waste", "lighting",
            "water", "drainage", "other"
        ];

        const priorities = ["high", "medium", "low"];

        if (!categories.includes(aiResult.category)) {
            aiResult.category = "other";
        }

        if (!priorities.includes(aiResult.priority)) {
            aiResult.priority = "medium";
        }

        return NextResponse.json(aiResult);

    } catch (error) {
        console.error("AI classification error:", error);

        return NextResponse.json(
            { error: "AI classification failed." },
            { status: 500 }
        );
    }
}
