const express = require("express");
const cors = require("cors");
const multer = require("multer");
const speech = require("@google-cloud/speech");
require("dotenv").config();

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB
  }
});

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

//const client = new speech.SpeechClient();

const useMockSTT = process.env.USE_MOCK_STT === "true";

let client = null;

if (!useMockSTT) {
  client = new speech.SpeechClient();
}

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Bulgarian STT backend is running"
  });
});

app.post("/stt", upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "No audio file uploaded"
      });
    }

    /*const audioBytes = req.file.buffer.toString("base64");

    const request = {
      audio: {
        content: audioBytes
      },
      config: {
        encoding: "WEBM_OPUS",
        sampleRateHertz: 48000,
        languageCode: "bg-BG",
        enableAutomaticPunctuation: true
      }
    };

    const [response] = await client.recognize(request);

    const transcript = response.results
      .map(result => result.alternatives[0].transcript)
      .join("\n");

    res.json({
      transcript
    });*/ 

    if (useMockSTT) {
  return res.json({
    transcript: "Това е примерен transcript от mock STT режим. Реалното разпознаване изисква Google Cloud credentials.",
    mode: "mock"
  });
}

const audioBytes = req.file.buffer.toString("base64");

const request = {
  audio: {
    content: audioBytes
  },
  config: {
    encoding: "WEBM_OPUS",
    sampleRateHertz: 48000,
    languageCode: "bg-BG",
    enableAutomaticPunctuation: true
  }
};

const [response] = await client.recognize(request);

const transcript = response.results
  .map(result => result.alternatives[0].transcript)
  .join("\n");

res.json({
  transcript,
  mode: "google-cloud-stt"
});

  } catch (error) {
    console.error("STT error:", error);

    res.status(500).json({
      error: "Speech-to-text failed",
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`STT backend running on http://localhost:${PORT}`);
});