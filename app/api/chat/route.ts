import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;
const openAiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL;

if (!supabaseUrl) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
if (!supabaseKey) throw new Error("Missing SUPABASE_SECRET_KEY");
if (!openAiKey) throw new Error("Missing OPENAI_API_KEY");
if (!model) throw new Error("Missing OPENAI_MODEL");

const supabase = createClient(supabaseUrl, supabaseKey);

const embeddings = new OpenAIEmbeddings({
  apiKey: openAiKey,
  model: "text-embedding-3-small",
});

const chat = new ChatOpenAI({
  apiKey: openAiKey,
  model,
  temperature: 0.2,
});

export async function POST(request: Request) {
  const body = await request.json();

  const message = body.message;

  if (typeof message !== "string" || message.trim().length === 0) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const queryEmbedding = await embeddings.embedQuery(message);

  const { data: matches, error } = await supabase.rpc("match_documents", {
    query_embedding: queryEmbedding,
    match_count: 4,
    filter: {},
  });

  if (error) {
    throw error;
  }

  const context = matches
    .map((match: { content: string }) => match.content)
    .join("\n\n");

  const response = await chat.invoke([
    {
      role: "system",
      content:
        "You are Coffee Bot for Degas Coffee. Answer using only the provided context. If the context does not contain the answer, say you do not know and suggest contacting support. Do not process orders, payments, or checkout.",
    },
    {
      role: "user",
      content: `Context:\n${context}\n\nQuestion:\n${message}`,
    },
  ]);

  return NextResponse.json({
    answer: String(response.content),
    sources: matches,
  });
}
