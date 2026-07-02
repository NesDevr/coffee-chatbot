# Coffee Chatbot

A Next.js coffee storefront with a floating AI chat widget. The chat uses OpenAI through LangChain and retrieves coffee knowledge from Supabase vector search before answering.

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- Supabase
- LangChain OpenAI
- OpenAI embeddings and chat models

## Getting Started

Install dependencies:

```bash
pnpm install
```

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_service_role_key
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase Setup

The app expects a `documents` table with vector embeddings and a `match_documents` RPC function. The ingestion script inserts chunks from `data/coffee-knowledge.txt` into the `documents` table using the `text-embedding-3-small` embedding model.

Expected document row shape:

- `content`: text chunk used as retrieval context
- `embedding`: vector embedding for the chunk
- `metadata`: JSON metadata, including source file and chunk index

The chat API calls:

```ts
supabase.rpc("match_documents", {
  query_embedding,
  match_count: 4,
  filter: {},
});
```

## Ingest Coffee Knowledge

After Supabase is configured and `.env.local` is present, ingest the knowledge base:

```bash
pnpm ingest
```

This reads `data/coffee-knowledge.txt`, splits it into overlapping chunks, embeds each chunk, and inserts the rows into Supabase.

## Scripts

```bash
pnpm dev      # Start the local Next.js dev server
pnpm build    # Build the app for production
pnpm start    # Start the production server
pnpm lint     # Run ESLint
pnpm ingest   # Embed and insert coffee knowledge into Supabase
```

## Project Structure

```text
app/
  api/chat/route.ts      Chat API route with retrieval-augmented answers
  page.tsx               Coffee storefront landing page
components/
  ChatWidget.tsx         Floating chat UI
data/
  coffee-knowledge.txt   Source knowledge for chat retrieval
scripts/
  ingest.mts             Supabase ingestion script
```

## Notes

- `SUPABASE_SECRET_KEY` should be a server-only key and must not be exposed in client code.
- The assistant is instructed to answer only from retrieved context and to avoid processing orders, payments, or checkout.
- Missing required environment variables throw errors at startup instead of silently falling back.
