const chunkText = (text, chunkSize = 700) => {
  const chunks = [];
  let index = 0;

  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push({
      chunkIndex: index++,
      text: text.slice(i, i + chunkSize)
    });
  }
 
  return chunks;
};

module.exports = { chunkText };
