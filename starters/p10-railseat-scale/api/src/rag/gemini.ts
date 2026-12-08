// Gemini calls (task 13). Read the kit's data/railseat/ask-railseat.md first.
// new GoogleGenAI() from @google/genai reads GEMINI_API_KEY; the model names come
// from GEMINI_EMBED_MODEL and GEMINI_CHAT_MODEL. Never set temperature, top_p or top_k.

/**
 * One text, one call: ai.models.embedContent({ model, contents: text, config:
 * { outputDimensionality: 768 } }), returning embeddings[0].values.
 */
export async function embed(text: string): Promise<number[]> {
  throw new Error("TODO(task 13): write embed");
}

/** ai.interactions.create({ model, system_instruction: instruction, input }), returning output_text. */
export async function answer(
  instruction: string,
  input: string,
): Promise<string> {
  throw new Error("TODO(task 13): write answer");
}
