
const key = ''
const url = "https://openrouter.ai/api/v1/chat/completions";
const modelName = "openai/gpt-3.5-turbo";

// Import faqs from faqs.js
let faqs;
try {
  faqs = require("./faqs.js");
} catch (e) {
  faqs = [];
}

async function chat(history) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: `${modelName}`,
      messages: history,
    }),
  });

  const data = await response.json();

  // Add assistant response to history
  if (data.choices && data.choices[0] && data.choices[0].message) {
    history.push({
      role: "assistant",
      content: data.choices[0].message.content,
    });
  }

  return data;
}

function buildHistory(userInput) {
  const history = [
    {
      role: "system",
      content: "You are a bot for OpenRouter. Just answer questions around it and act as a support personal.",
    },
    {
      role: "system",
      content: "Here are some FAQs for context: " + JSON.stringify(faqs),
    },
  ];
  if (userInput) {
    history.push({
      role: "user",
      content: userInput,
    });
  }
  return history;
}

const userInput = "What is the meaning of life?";
const history = buildHistory(userInput);

chat(history)
  .then((result) => {
    console.log(result);
    console.log("\nUpdated history:", history);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
