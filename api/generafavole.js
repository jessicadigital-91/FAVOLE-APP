export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metodo non consentito" });
  }

  const { nome, eta, tema } = req.body;

  const prompt = `
  Crea una favola per un bambino di nome ${nome}, di ${eta} anni.
  Tema della storia: ${tema}.
  Deve essere dolce, educativa e con morale finale.
  `;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const testo = data.choices[0].message.content;

  res.status(200).json({ favola: testo });
}
