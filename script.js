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
    const meanings = data[0].meanings;

    // Map through all meanings
    result.innerHTML = meanings
      .map((meaning) => {
        const def = meaning.definitions[0];
        return `
          <div class="definition-card">
            <h3>${data[0].word}</h3>
            <span class="part-of-speech">${meaning.partOfSpeech}</span>
            <p><strong>Definition:</strong> ${def.definition}</p>
            ${
              def.example
                ? `<p class="example"><strong>Example:</strong> ${def.example}</p>`
                : ""
            }
          </div>
        `;
      })
      .join("");
  } catch (error) {
    console.error(error);
    result.innerHTML = "<p>Error fetching definition.</p>";
  }
}

btn.addEventListener("click", findWord);
