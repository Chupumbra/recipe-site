const express = require("express");
const cors = require("cors");

const recipesData = require('./recipes.json');

const app = express();

app.use(cors());
app.use(express.json());

const recipes = recipesData.recipes;

// передача полей рецепта в модель
async function askAI(message) {
  const context = recipes
    .map(r => {
      return `
Название: ${r.name}
Категория: ${r.category}
Ингредиенты: ${r.ingredients.join(", ")}
Шаги: ${r.steps.join(", ")}
`;
    })
    .join("\n");

  try {
    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3.1",
        options: {
          num_predict: 150,      // кол-во слов в отчете
          temperature: 0.5,      // креативность ответа (предсказумеость средняя)
          top_k: 40,             // рассматривать варианты
          num_ctx: 2048          // кол-во текста, который помнит модель
        },
        prompt: `
Ты кулинарный ассистент.

Используй только базу рецептов ниже.

Если пользователь спрашивает:
- рецепт
- замену ингредиента
- что приготовить

отвечай на основе базы.

БАЗА:
${context}

ВОПРОС:
${message}
        `,
        stream: false
      })
    });

    const data = await res.json();

    return data.response;
  } catch (err) {
    return "Ошибка Ollama: проверь, запущен ли ollama serve";
  }
}

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.json({ reply: "Пустой запрос" });
  }

  const reply = await askAI(message);

  res.json({ reply });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});