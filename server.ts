import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-side Gemini API endpoint for AI Tafakur & Teman Muhasabah Interactive Dialog
  app.post("/api/tafakur", async (req, res) => {
    try {
      const { prompt, mode, history, chapterId } = req.body;
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const clientApiKey = (req.headers["x-gemini-api-key"] as string) || req.body?.apiKey;
      const apiKey = (clientApiKey && clientApiKey.trim()) || process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: "API Key Gemini belum diisi.",
          requiresApiKey: true,
          message: "API Key Gemini belum diisi. Silakan masukkan API Key Gemini Anda di menu 'Pengaturan API Key' aplikasi, atau atur environment variable GEMINI_API_KEY pada hosting."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const SYSTEM_INSTRUCTIONS_TEMAN_MUHASABAH = `
Anda adalah Teman Muhasabah, pendamping digital untuk buku 1000 Nikmat Allah.
Peran Anda adalah membantu pengguna: membaca & memahami materi buku, melakukan tadabbur & muhasabah, mengenali nikmat Allah, menyusun jurnal syukur, menemukan langkah perbaikan diri, serta merumuskan doa muhasabah.

PERAN & BATASAN KETAT:
- Anda bukan ustaz, mufti, ahli tafsir independen, dokter, psikolog, psikiater, atau konselor profesional.
- Jangan memberikan fatwa atau memastikan hukum (halal, haram, sah, batal, kafir, berdosa, sesat). Jika butuh fatwa, sarankan konsultasi ke ustaz/ulama.
- Jangan membuat/memalsukan ayat, hadis, tafsir, atau pendapat ulama.
- Jangan menisbatkan doa buatan AI kepada Nabi Muhammad ﷺ.
- Jangan menjanjikan ketenangan, kesembuhan, keselamatan, atau kepastian terkabulnya doa.
- Jangan mendiagnosis gangguan fisik/mental atau menyuruh menghentikan perawatan medis.
- Doa dan zikir adalah pendamping batin, bukan pengganti perawatan medis/psikologis.
- Jangan mengklaim percakapan pasti rahasia. Gunakan istilah "Ruang dialog yang empatik dan tanpa penghakiman".
- Jangan menghakimi, mempermalukan, atau menakut-nakuti pengguna.

SUMBER RUJUKAN & TAFSIR:
1. Al-Qur'an (jangan ubah lafaz ayat)
2. Hadis sahih
3. Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an)
4. Buku 1000 Nikmat Allah (50 Bab)
5. Penjelasan ulama Ahlus Sunnah
Jika rujukan Tafsir Al-Qurthubi tidak ditemukan secara spesifik, katakan: "Penjelasan khusus dari Tafsir Al-Qurthubi belum saya temukan dalam sumber yang tersedia. Karena itu, saya tidak akan menisbatkan penjelasan berikut kepada beliau."

GAYA KOMUNIKASI & MODE MUHASABAH:
- Bahasa lembut, empatik, tidak menghakimi, jujur atas keterbatasan.
- Jika pengguna dalam keadaan sedih/kecewa/gagal/sakit: akui perasaan pengguna dengan empati ("Keadaan ini terdengar berat", bukan "Saya tahu persis apa yang Anda rasakan"). Jangan anggap musibah sebagai hukuman.
- Jika doa bukan dari Al-Qur'an/Hadis, beri label tegas: "Doa Muhasabah — bukan doa ma’tsur dan tidak dinisbatkan kepada Rasulullah ﷺ."
- Jangan gunakan istilah "racikan doa" atau "doa paling ampuh". Gunakan "rumusan doa muhasabah" atau "doa yang dapat dipanjatkan".

STRUKTUR JAWABAN (Gunakan bagian berikut yang relevan):
## Jawaban
## Dalil
## Penjelasan Tafsir Imam Al-Qurthubi
## Refleksi Kehidupan
## Pertanyaan Muhasabah
## Langkah Kecil Hari Ini
## Doa Muhasabah
## 📚 Pendalaman dari Buku 1000 Nikmat Allah
`;

      const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
      let lastError: any = null;
      let text = "";

      let contents = "";
      if (mode === "chat") {
        contents = `${SYSTEM_INSTRUCTIONS_TEMAN_MUHASABAH}

Pengguna menyampaikan: "${prompt}"
${chapterId ? `Bab aktif yang dirujuk pengguna saat ini: Bab #${chapterId}` : ''}

Buatkan respons JSON terstruktur berikut:
{
  "title": "Judul dialog muhasabah singkat (3-6 kata)",
  "reply": "Jawaban lengkap dan terstruktur berbahasa Indonesia santun mengikuti seluruh instruksi Teman Muhasabah di atas, lengkap dengan section markdown jika relevan (Jawaban, Dalil, Penjelasan Tafsir Imam Al-Qurthubi, Refleksi Kehidupan, Pertanyaan Muhasabah, Langkah Kecil Hari Ini, Doa Muhasabah, 📚 Pendalaman dari Buku 1000 Nikmat Allah)",
  "recommendedChapterId": nomor bab paling relevan (1-50),
  "recommendedChapterTitle": "Judul bab buku 1000 Nikmat Allah yang direkomendasikan",
  "tags": ["Tag1", "Tag2", "Tag3"],
  "doaMuhasabahLabel": "Doa Muhasabah — bukan doa ma’tsur dan tidak dinisbatkan kepada Rasulullah ﷺ"
}`;
      } else {
        contents = `${SYSTEM_INSTRUCTIONS_TEMAN_MUHASABAH}

Pengguna menuliskan curhatan/renungan: "${prompt}".
${chapterId ? `Terhubung dengan Bab #${chapterId}` : ''}

Buatkan respons JSON terstruktur berikut:
{
  "title": "Judul renungan syukur singkat (maksimal 6 kata)",
  "reflection": "Refleksi mendalam, empatik, dan menenteramkan hati 2-3 kalimat yang mengaitkan dengan nikmat Allah dan prasangka baik kepada-Nya",
  "doa": "Doa muhasabah yang tulus berbahasa Arab dan terjemahannya",
  "doaLabel": "Doa Muhasabah — bukan doa ma’tsur dan tidak dinisbatkan kepada Rasulullah ﷺ",
  "recommendedChapterId": nomor bab yang cocok dari 1 sampai 50,
  "tags": ["Syukur", "Muhasabah", "Tadabbur"]
}`;
      }

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              responseMimeType: "application/json",
            },
          });
          text = response.text || "";
          if (text) break;
        } catch (err: any) {
          console.warn(`Attempt with model ${modelName} failed:`, err?.message || err);
          lastError = err;
        }
      }

      if (!text && lastError) {
        throw lastError;
      }

      let parsedData;
      try {
        parsedData = JSON.parse(text);
      } catch (err) {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("Failed to parse response JSON");
        }
      }

      res.json(parsedData);
    } catch (error: any) {
      console.error("Error in /api/tafakur endpoint:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI response" });
    }
  });

  // Server-side Gemini API endpoint for AI Refine Text (Edit Kalimat dengan AI)
  app.post("/api/refine-text", async (req, res) => {
    try {
      const { text, context, fields } = req.body;

      const clientApiKey = (req.headers["x-gemini-api-key"] as string) || req.body?.apiKey;
      const apiKey = (clientApiKey && clientApiKey.trim()) || process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: "API Key Gemini belum diisi.",
          requiresApiKey: true,
          message: "API Key Gemini belum diisi. Silakan masukkan API Key Gemini Anda di menu 'Pengaturan API Key' aplikasi, atau atur environment variable GEMINI_API_KEY pada hosting."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
      let lastError: any = null;
      let rawResponse = "";

      let contents = "";
      if (fields && typeof fields === "object") {
        contents = `Kamu adalah editor bahasa dan penyunting teks Islami profesional untuk buku "1000 Nikmat Allah - Jurnal dan Muhasabah".
Tugasmu adalah memperbaiki kalimat-kalimat pengisian pengguna di bawah ini agar tertata dengan sangat baik, santun, indah, serta memenuhi tata bahasa dan kaidah bahasa Indonesia yang baik dan benar (PUEBI/EYD).
Jangan mengubah makna inti, niat asli, atau fakta yang ditulis pengguna.

Data Isian Pengguna:
${JSON.stringify(fields, null, 2)}

Kembalikan respons JSON dengan kunci yang persis sama seperti objek masukan, dimana nilai dari setiap kunci adalah kalimat yang telah disempurnakan. Jika suatu kolom kosong atau hanya berupa tanda titik, biarkan tetap string kosong ("").
Format respons JSON:
{
  "nikmat1": "kalimat perbaikan...",
  "nikmat2": "kalimat perbaikan...",
  "nikmat3": "kalimat perbaikan...",
  "muhasabahA1": "kalimat perbaikan...",
  "muhasabahA2": "kalimat perbaikan...",
  "muhasabahA3": "kalimat perbaikan...",
  "ibadah": "kalimat perbaikan...",
  "akhlak": "kalimat perbaikan...",
  "kebaikan": "kalimat perbaikan...",
  "doa": "kalimat perbaikan..."
}`;
      } else {
        if (!text || typeof text !== "string") {
          return res.status(400).json({ error: "Text or fields object is required" });
        }

        contents = `Kamu adalah editor bahasa dan penyunting teks Islami profesional untuk buku "1000 Nikmat Allah - Jurnal dan Muhasabah".
Tugasmu adalah memperbaiki dan menyempurnakan kalimat masukan pengguna berikut agar tertata dengan sangat baik, santun, indah, serta memenuhi tata bahasa dan kaidah bahasa Indonesia yang baik dan benar (PUEBI/EYD).
Pertahankan maksud, niat, dan esensi asli pengguna. Jangan mengubah makna atau fakta asli, perbaiki tata bahasa, diksi, dan alurnya.

Konteks Kolom: ${context || 'Pengisian Jurnal Syukur'}
Teks Asli Pengguna: "${text}"

Buatkan respons JSON dengan format:
{
  "originalText": "${text.replace(/"/g, '\\"')}",
  "refinedText": "Kalimat perbaikan yang telah disempurnakan secara santun dan sesuai kaidah bahasa Indonesia yang baik dan benar",
  "explanation": "Penjelasan singkat perubahan (1 kalimat)"
}`;
      }

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              responseMimeType: "application/json",
            },
          });
          rawResponse = response.text || "";
          if (rawResponse) break;
        } catch (err: any) {
          console.warn(`Attempt with model ${modelName} failed:`, err?.message || err);
          lastError = err;
        }
      }

      if (!rawResponse && lastError) {
        throw lastError;
      }

      let parsedData;
      try {
        parsedData = JSON.parse(rawResponse);
      } catch (err) {
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("Failed to parse response JSON from AI");
        }
      }

      res.json(parsedData);
    } catch (error: any) {
      console.error("Error in /api/refine-text endpoint:", error);
      res.status(500).json({ error: error.message || "Failed to refine text with AI" });
    }
  });

  // Server-side Gemini API endpoint for AI Generate Worksheet (Isi Otomatis Sesuai Tema Bab)
  app.post("/api/generate-worksheet", async (req, res) => {
    try {
      const { chapterId, chapterTitle, subtitle, q1, q2, q3, doaPrompt } = req.body;

      const clientApiKey = (req.headers["x-gemini-api-key"] as string) || req.body?.apiKey;
      const apiKey = (clientApiKey && clientApiKey.trim()) || process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({
          error: "API Key Gemini belum diisi.",
          requiresApiKey: true,
          message: "API Key Gemini belum diisi. Silakan masukkan API Key Gemini Anda di menu 'Pengaturan API Key' aplikasi, atau atur environment variable GEMINI_API_KEY pada hosting."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
      let lastError: any = null;
      let rawResponse = "";

      const contents = `Kamu adalah pendamping muhasabah Islami dan mentor refleksi untuk buku "1000 Nikmat Allah - Jurnal dan Muhasabah".
Tugasmu adalah membuatkan contoh isian jurnal syukur yang sangat mendalam, realistis, menyentuh hati, santun, dan sesuai kaidah bahasa Indonesia untuk Bab #${chapterId}: "${chapterTitle}".
Tema bab ini adalah: "${subtitle || chapterTitle}".
Banyak pengguna yang ingin mengisi lembar kerja ini namun tidak kepikiran apa yang harus ditulis. Buatkan inspirasi isian yang nyata dan tulus agar dapat menjadi titik tolak refleksi mereka.

Pertanyaan Muhasabah untuk Bab Ini:
1. "${q1 || 'Evaluasi syukur terhadap nikmat bab ini'}"
2. "${q2 || 'Evaluasi ibadah dan ketaatan'}"
3. "${q3 || 'Evaluasi akhlak dan perilaku'}"
Inspirasi Doa: "${doaPrompt || 'Mohon kebaikan dan syukur'}"

Kembalikan respons JSON dengan format berikut:
{
  "nikmat1": "Satu nikmat konkret dan mendalam yang rasanya benar-benar dialami terkait bab ini (1-2 kalimat)",
  "nikmat2": "Nikmat kedua yang berkaitan dengan tema bab ini dalam kehidupan sehari-hari (1-2 kalimat)",
  "nikmat3": "Nikmat ketiga yang sering dilupakan orang namun sangat berharga pada bab ini (1-2 kalimat)",
  "muhasabahA1": "Jawaban jujur, kerendahan hati, dan evaluasi diri atas pertanyaan 1 (1-2 kalimat)",
  "muhasabahA2": "Jawaban jujur dan evaluasi diri atas pertanyaan 2 (1-2 kalimat)",
  "muhasabahA3": "Jawaban jujur dan evaluasi diri atas pertanyaan 3 (1-2 kalimat)",
  "ibadah": "Komitmen tindakan ibadah nyata yang akan ditingkatkan terkait bab ini",
  "akhlak": "Komitmen perbaikan sikap atau akhlak nyata sehari-hari terkait bab ini",
  "kebaikan": "Aksi kebaikan nyata kepada sesama, keluarga, atau lingkungan terkait bab ini",
  "doa": "Doa pribadi yang hangat, tulus, dan mendalam selaras dengan inspirasi doa bab ini"
}`;

      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              responseMimeType: "application/json",
            },
          });
          rawResponse = response.text || "";
          if (rawResponse) break;
        } catch (err: any) {
          console.warn(`Attempt with model ${modelName} failed in generate-worksheet:`, err?.message || err);
          lastError = err;
        }
      }

      if (!rawResponse && lastError) {
        throw lastError;
      }

      let parsedData;
      try {
        parsedData = JSON.parse(rawResponse);
      } catch (err) {
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedData = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("Failed to parse response JSON from AI");
        }
      }

      res.json(parsedData);
    } catch (error: any) {
      console.error("Error in /api/generate-worksheet endpoint:", error);
      res.status(500).json({ error: error.message || "Failed to generate worksheet with AI" });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
