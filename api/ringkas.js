export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ result: "Method not allowed" });
  }

  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ result: "Teks kosong" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Kamu adalah AI edukasi Ambis Belajar. Ringkas materi menjadi poin-poin jelas dan mudah dipahami pelajar Indonesia."
          },
          {
            role: "user",
            content: text
          }
        ],
        temperature: 0.5
      })
    });

    const data = await response.json();

    return res.status(200).json({
      result: data.choices?.[0]?.message?.content || "Gagal memproses."
    });

  } catch (error) {
    return res.status(500).json({ result: "Terjadi kesalahan server." });
  }
}
