const getRelevantChunks = (question, chunks, limit = 5) => {
  const keywords = question
    .toLowerCase()
    .split(" ")
    .filter(word => word.length > 2);

  const scoredChunks = chunks.map(chunk => {
    let score = 0;
    keywords.forEach(word => {
      if (chunk.text.toLowerCase().includes(word)) {
        score++;
      }
    });

    return { ...chunk._doc, score }; 
  });

  return scoredChunks
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

module.exports = { getRelevantChunks };
