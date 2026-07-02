import { config } from "dotenv";
import fs from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
import { OpenAIEmbeddings } from "@langchain/openai";

config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;
const openAiKey = process.env.OPENAI_API_KEY;

if (!supabaseUrl) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
if (!supabaseKey) throw new Error("Missing SUPABASE_SECRET_KEY");
if (!openAiKey) throw new Error("Missing OPENAI_API_KEY");

function splitText(text: string, chunkSize = 700, overlap = 120) {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    const chunk = text.slice(start, end).trim();

    if (chunk.length > 0) {
      chunks.push(chunk);
    }

    start += chunkSize - overlap;
  }

  return chunks;
}

const supabase = createClient(supabaseUrl, supabaseKey);

const embeddings = new OpenAIEmbeddings({
  apiKey: openAiKey,
  model: "text-embedding-3-small",
});

const source = await fs.readFile("data/coffee-knowledge.txt", "utf8");
const chunks = splitText(source);
const vectors = await embeddings.embedDocuments(chunks);

const rows = chunks.map((content, index) => ({
  content,
  embedding: vectors[index],
  metadata: {
    source: "coffee-knowledge.txt",
    chunk: index,
  },
}));

const { error } = await supabase.from("documents").insert(rows);

if (error) {
  throw error;
}

console.log(`Inserted ${rows.length} document chunks.`);
