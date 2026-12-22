
import { GoogleGenerativeAI } from "@google/generative-ai";
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY!
);

export async function POST(request: Request) {
    try {
        const { description, location } = await request.json();

        if (!description?.trim() || !location?.trim()) {
            return NextResponse.json(
                { error: "Description and location are required." },
                { status: 400 }
            );
        }

        const { data: reports, error } = await supabase
            .from("reports")
            .select("id, description, location, category")
            .ilike("location", location.trim())
            .limit(20);

        if (error) throw error;

        if (!reports || reports.length === 0) {
            return NextResponse.json({
                isDuplicate: false,
                duplicateOf: null,
                reason: "No existing reports found at this location.",
            });
        }

        const model = genAI.getGenerativeModel({
            model: "gemini-3.5-flash-lite",
            generationConfig: {
                responseMimeType: "application/json",
            },
        });

        const result = await model.generateContent(`
      Compare this new civic report with existing reports.

      NEW REPORT:
Description: ${description}
Location: ${location}

      EXISTING REPORTS:
      ${JSON.stringify(reports)}

      Identify a duplicate only if it describes the same
      underlying civic issue at the same location.

      Similar categories alone do not mean duplicate.

      Return JSON:
      {
        "isDuplicate": true or false,
        "duplicateOf": "existing report ID or null",
        "reason": "short explanation"
      }

      Only return valid JSON.
    `);

        const aiResult = JSON.parse(result.response.text());

        const matchedReport = reports.find(
            (report) => report.id === aiResult.duplicateOf
        );

        return NextResponse.json({
            isDuplicate:
                aiResult.isDuplicate === true && !!matchedReport,
            duplicateOf:
                aiResult.isDuplicate === true && matchedReport
                    ? matchedReport.id
                    : null,
            reason: aiResult.reason || "Analysis completed.",
        });

    } catch (error) {
        console.error("Duplicate detection error:", error);

        return NextResponse.json(
            { error: "Duplicate detection failed." },
            { status: 500 }
        );
    }
}
