import OpenAI from "openai";

export const runtime = "nodejs";

type SuggestRequestBody = {
  preferences?: string;
  dislikes?: string;
  budget?: number;
  period?: "daily" | "weekly";
  pantry?: string;
};

export async function POST(request: Request): Promise<Response> {
  if (!process.env.OPENAI_API_KEY) {
    return new Response(
      JSON.stringify({ error: "Missing OPENAI_API_KEY in environment" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: SuggestRequestBody;
  try {
    body = (await request.json()) as SuggestRequestBody;
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid JSON body" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const {
    preferences = "",
    dislikes = "",
    budget = 100,
    period = "weekly",
    pantry = "",
  } = body;

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const system =
    "You are Family Feast, a meal planning assistant. Always output realistic meal ideas with complete descriptions, " +
    "servings, ingredients, and prep steps. Optimize for the provided budget and prefer items already in the pantry.";

  const user = `Plan ${period} meals based on:
Preferences: ${preferences || "(none specified)"}
Dislikes: ${dislikes || "(none specified)"}
Budget: $${budget}
Pantry: ${pantry || "(empty)"}

Return JSON with keys: meals (array of { name, description, ingredients[], steps[] }), shoppingList (array of items), and budgetSummary.`;

  try {
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.7,
    });

    const output = response.output_text || "";

    // Try to parse JSON from the model; if it fails, return raw text
    try {
      const parsed = JSON.parse(output);
      return new Response(JSON.stringify(parsed), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      return new Response(JSON.stringify({ raw: output }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error calling OpenAI";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}


