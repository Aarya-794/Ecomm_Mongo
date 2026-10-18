import OpenAI from "openai";
import Fuse from "fuse.js";
import connectDb from "@/lib/db";
import Products from "@/models/Product";

const openai = process.env.OPENAI_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_KEY })
  : null;
const ignoredSearchTerms = new Set([
  "a",
  "an",
  "and",
  "daily",
  "everyday",
  "find",
  "for",
  "i",
  "me",
  "need",
  "of",
  "or",
  "please",
  "product",
  "products",
  "search",
  "show",
  "the",
  "to",
  "want",
  "with",
]);

export async function POST(request) {
  let query;
  try {
    ({ query } = await request.json());
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (typeof query !== "string" || !query.trim()) {
    return Response.json({ error: "Enter a product search query." }, { status: 400 });
  }

  try {
    await connectDb();
    const databaseProducts = await Products.find({}).lean();
    const products = databaseProducts.map((product) => ({
      _id: String(product._id),
      title: product.title ?? "",
      description: product.description ?? "",
      category: product.category ?? "",
      price: typeof product.price === "number" ? product.price : null,
      image: product.image ?? "",
    }));

    let searchTerms = query.trim();
    if (openai) {
      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          temperature: 0,
          messages: [
            {
              role: "system",
              content:
                "Extract 1 to 5 concise product keywords from the user's query. Correct obvious spelling mistakes using context and remove filler words. Return only comma-separated keywords, most specific first. Example: 'daily bacg' becomes 'backpack, bag'. Do not explain.",
            },
            { role: "user", content: query.trim() },
          ],
        });

        searchTerms = completion.choices[0]?.message?.content?.trim() || searchTerms;
      } catch (error) {
        console.warn("AI keyword extraction unavailable; using fuzzy search:", error.message);
      }
    }

    const fuse = new Fuse(products, {
      keys: [
        { name: "title", weight: 0.55 },
        { name: "description", weight: 0.3 },
        { name: "category", weight: 0.15 },
      ],
      threshold: 0.6,
      ignoreLocation: true,
      includeScore: true,
    });
    const terms = [...new Set(
      searchTerms
        .toLowerCase()
        .split(/[,\n]+/)
        .flatMap((keyword) => keyword.split(/\s+/))
        .map((term) => term.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, ""))
        .filter((term) => term.length > 2 && !ignoredSearchTerms.has(term)),
    )];
    const bestMatches = new Map();

    for (const term of terms) {
      for (const result of fuse.search(term)) {
        if (result.score <= 0.4) {
          const current = bestMatches.get(result.item._id);
          if (!current || result.score < current.score) {
            bestMatches.set(result.item._id, result);
          }
        }
      }
    }

    const matches = [...bestMatches.values()]
      .sort((first, second) => first.score - second.score)
      .map(({ item }) => item);

    return Response.json({ products: matches });
  } catch (error) {
    console.error("POST /api/ai-search error:", error);
    return Response.json({ error: "Product search failed." }, { status: 500 });
  }
}