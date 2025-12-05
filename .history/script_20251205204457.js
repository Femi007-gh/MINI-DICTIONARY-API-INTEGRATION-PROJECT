const wordInput = document.getElementById("word");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

async function findWord() {
  const word = wordInput.value.trim();

  if (!word) {
    result.innerHTML = "<p>Please type a word.</p>";
    return;
  }

  result.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    if (!response.ok) {
      result.innerHTML = "<p>Word not found 😢</p>";
      return;
    }

    const data = await response.json();
    const definition = data[0].meanings[0].definitions[0];

    result.innerHTML = `
      <h3>${word}</h3>
      <p><strong>Definition:</strong> ${definition.definition}</p>
      ${
        definition.example
          ? `<p><strong>Example:</strong> ${definition.example}</p>`
          : ""
      }
    `;
  } catch (error) {
    console.error(error);
    result.innerHTML = "<p>Error fetching definition.</p>";
  }
}

btn.addEventListener("click", findWord);
