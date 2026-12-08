# Ask RailSeat: a free Gemini API key and the models to use

Ask RailSeat (P10) answers travel questions from [`travel-rules.md`](travel-rules.md) and cites the rule it used.
It uses Google's Gemini API from Node, through your own free API key (a secret code that lets your program call the API) and Google's official npm package, `@google/genai`.

**Checked on 25 November 2026** against Google's Gemini API documentation and `@google/genai` 3.6.1.
Google moved those pages from `ai.google.dev/gemini-api/docs` to `aistudio.google.com/docs`; the old links still redirect.
Model names change every few months. If a model below stops working, check the [models page](https://aistudio.google.com/docs/models) and tell your mentor.

## 1. Get a free API key

1. Open [Google AI Studio's API keys page](https://aistudio.google.com/app/apikey) and sign in with your personal Google account.
2. Accept the terms if AI Studio asks you to.
3. Select **Create API key**. AI Studio makes a Google Cloud project for the key.
4. Copy the key. Treat it like a password: anyone with the key can use your quota.

### The free tier: what you get and what you give

- The models in section 3 are free of charge on the free tier. You do not need a card.
- **On the free tier, Google may use your prompts and the answers to improve its products.** So never send real personal data, such as a passenger's name, phone number or Aadhaar number. Use made-up test data.
- On the free tier, Google keeps each interaction (a question and its answer) for 1 day.
- Rate limits (the number of requests you may make) are counted **per project, not per API key**. A second key in the same project does not give you more.
- Google does not print the free-tier numbers in its documentation. See your real limits on the [rate limit page in AI Studio](https://aistudio.google.com/rate-limit). It shows requests per minute (RPM), tokens per minute (TPM) and requests per day (RPD) for each model.
- The daily count starts again at midnight Pacific time: 13:30 in India from November to early March, and 12:30 from March to early November.
- When you go over a limit, the API answers `429`. Wait a minute and try again. Embedding the 40 rules one at a time is 40 requests, so a script that embeds them may need a short pause between calls.
- A project created outside AI Studio may need verification before it can use the free tier. Create the key in AI Studio to avoid this.

## 2. Keep the key in `.env`, never in Git

In your `railseat/api/` folder, create a file named `.env` with your key and the two model names from section 3:

```bash
GEMINI_API_KEY=paste-your-key-here
GEMINI_CHAT_MODEL=gemini-3.5-flash-lite
GEMINI_EMBED_MODEL=gemini-embedding-2
```

Commit a `.env.example` with the names only, so others know the settings exist:

```bash
GEMINI_API_KEY=
GEMINI_CHAT_MODEL=
GEMINI_EMBED_MODEL=
```

Your course repository's root `.gitignore` already lists `.env` (from the Launchpad). Check that Git ignores your file:

```bash
git check-ignore -v railseat/api/.env
```

It prints the `.gitignore` line that matches. If it prints nothing, Git would commit your key: fix `.gitignore` first.
If a key ever reaches GitHub, delete it in AI Studio at once and create a new one.

Node reads `.env` for you when you start a program with `--env-file`:

```bash
node --env-file=.env chat-example.js
```

`new GoogleGenAI()` finds the key by itself in the `GEMINI_API_KEY` environment variable, so the key never appears in your code.
Your RailSeat scripts use `--env-file-if-exists=.env` (as in `npm run dev`), which does the same and does not fail when there is no `.env`.

## 3. The models

| Job | Setting | Model name | Notes |
|---|---|---|---|
| Answering questions | `GEMINI_CHAT_MODEL` | `gemini-3.5-flash-lite` | Stable. Fast, and free on the free tier. Use this one. |
| Answering harder questions | `GEMINI_CHAT_MODEL` | `gemini-3.8-flash` | Stable. Better at reasoning, but slower. Free on the free tier. |
| Embeddings | `GEMINI_EMBED_MODEL` | `gemini-embedding-2` | Google's latest embedding model, with no shutdown date. Turns text (up to 8,192 tokens) into a list of numbers. Use this one. |
| Embeddings (older model) | `GEMINI_EMBED_MODEL` | `gemini-embedding-001` | Text only, up to 2,048 tokens. It shuts down on 14 May 2028. Use it only if your code already does. |

An **embedding** is a list of numbers that stands for the meaning of a text. Texts with similar meanings get similar lists.
Do not start new code with `gemini-2.5-flash` or `gemini-2.5-pro`: Google has deprecated them. From 1 December 2026, it sends their requests to newer models.

Keep the model names in `.env`, not in your code: when Google retires a model, you change one line and run nothing else.

## 4. The embedding settings for Ask RailSeat

- **Model:** `gemini-embedding-2`, for the rules and for every question. Vectors from different models cannot be compared, so never mix them.
- **Size:** set `outputDimensionality: 768`. The default is 3,072 numbers. PostgreSQL's pgvector indexes work only up to 2,000 numbers, and Google recommends 768 as a smaller size. Store the vectors in a `vector(768)` column.
- **No `taskType`:** `gemini-embedding-2` does not accept the `taskType` setting. Write the task inside the text instead, as Google's documentation shows:
  - each rule: `title: Rule 26 | text: <the text of the rule>`
  - each question: `task: question answering | query: <the passenger's question>`
- **One text, one call:** if you give `gemini-embedding-2` a list of texts, it returns **one combined vector** for all of them. Embed one text per call, and read the vector from `embeddings[0].values`.
- **Normalised:** `gemini-embedding-2` returns vectors of length 1, also at 768 numbers. Compare them with pgvector's cosine distance operator, `<=>`.

The older `gemini-embedding-001` works differently: it takes `taskType: "RETRIEVAL_DOCUMENT"` for the rules and `taskType: "RETRIEVAL_QUERY"` for questions, and returns one vector per text in a list. At 768 numbers, you must normalise its vectors yourself.

## 5. Never set `temperature`

Do not set `temperature`, `top_p` or `top_k` in any request. Leave them out completely.
Google's guidance: Gemini 3.6 and later models ignore custom values for these settings, send back a deprecation warning, and will answer `400` in a future release; for earlier Gemini 3 models, changing them from the default makes the model's reasoning worse.
Older tutorials set `temperature: 0` to get "the same answer every time". With these models, keep the answer on track with a clear system instruction and the retrieved rules instead.

## 6. Two short examples

In a scratch folder outside your course repository (or in `railseat/api/`; the version is in the kit's `VERSIONS.md`):

```bash
npm init -y
npm pkg set type=module
npm install @google/genai
```

Create `.env` there as in section 2.

**Ask a question** (`chat-example.js`). This uses the Interactions API (`ai.interactions.create`), which Google's current documentation recommends for new projects:

```js
// chat-example.js: ask Gemini one question, answered only from the rule we give it.
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI(); // reads GEMINI_API_KEY from the environment
const rule = "Rule 38: Only dogs and cats may travel. They travel only in 1A, when your group books the whole cabin.";

const interaction = await ai.interactions.create({
  model: process.env.GEMINI_CHAT_MODEL,
  system_instruction: "Answer only from the rules given. Cite the rule number, like [Rule 38].",
  input: `${rule}\n\nQuestion: Can I take my cat in 3A?`,
});
console.log(interaction.output_text);
```

Run it with `node --env-file=.env chat-example.js`. You should see an answer that says no and cites [Rule 38].
The names are written as Google's API writes them, with underscores: `system_instruction` (the instruction that frames every answer), `input` (the rules and the question) and `output_text` (the answer as text).

**Make an embedding** (`embed-example.js`):

```js
// embed-example.js: turn one rule into a vector of 768 numbers.
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI(); // reads GEMINI_API_KEY from the environment

const result = await ai.models.embedContent({
  model: process.env.GEMINI_EMBED_MODEL,
  contents: "title: Rule 38 | text: Only dogs and cats may travel. They travel only in 1A.",
  config: { outputDimensionality: 768 },
});
console.log(result.embeddings[0].values.length); // prints 768
```

Run it with `node --env-file=.env embed-example.js`.

In TypeScript (RailSeat's `src/rag/gemini.ts`) the calls are the same. Two lines change, because TypeScript checks what can be missing:
`process.env.GEMINI_CHAT_MODEL` may be `undefined`, so check it once at start-up and throw a clear error when it is not set;
and `result.embeddings` is optional, so read the vector with `result.embeddings?.[0]?.values` and throw when there is none.

## 7. If something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| `API key should be set when using the Gemini API.` | Your program did not get the key | Start it with `node --env-file=.env ...` from the folder that holds `.env` |
| `400` and `API_KEY_INVALID` (`API key not valid`) | The key is wrong | Check the key in `.env`: no spaces or quotes around it. Copy it again from AI Studio |
| `429` (`RESOURCE_EXHAUSTED`, rate limit or quota exceeded) | You went over a rate limit | Wait a minute. Check your limits on the AI Studio rate limit page |
| `404` and the model name | The model name has a typing mistake, or Google retired the model | Copy the name from section 3 into `.env`, then check the models page |
| `400` and a parameter name | A setting the API does not know, such as `taskType` on `gemini-embedding-2`, or an old setting such as `temperature` | Remove it (sections 4 and 5) |
| `expected 768 dimensions, not 3072` from PostgreSQL | You left out `outputDimensionality: 768` | Add it to every `embedContent` call, then embed the rules again |
| `Cannot find package '@google/genai'` | The package is not in this folder's `node_modules` | Run `npm install @google/genai` in that folder |

Google's pages for this file: [models](https://aistudio.google.com/docs/models), [embeddings](https://aistudio.google.com/docs/embeddings), [Interactions API](https://aistudio.google.com/docs/interactions), [pricing and the free tier](https://aistudio.google.com/docs/pricing), [rate limits](https://aistudio.google.com/docs/rate-limits), [API keys](https://aistudio.google.com/docs/api-key) and [troubleshooting](https://aistudio.google.com/docs/troubleshooting).
