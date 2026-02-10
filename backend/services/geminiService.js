const { GoogleGenerativeAI } = require('@google/generative-ai')

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

const askGemini = async (chunks, question) => {
  const model = genAI.getGenerativeModel({
    model: 'gemini-pro'
  })

  const context = chunks
    .map((c, i) => `Chunk ${i + 1}:\n${c.text}`)
    .join('\n\n')

  const prompt = `
You are a helpful assistant.
You must answer ONLY using the provided context.
If the answer is not present, say:
"I don't know based on the provided documents."

Context:
${context}

Question:
${question}
`

  const result = await model.generateContent(prompt)
  return result.response.text()
}

module.exports = { askGemini }