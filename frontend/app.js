let mediaRecorder;
let audioChunks = [];

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("status");
const transcriptBox = document.getElementById("transcript");

startBtn.addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    audioChunks = [];

    mediaRecorder = new MediaRecorder(stream, {
      mimeType: "audio/webm"
    });

    mediaRecorder.ondataavailable = event => {
      if (event.data.size > 0) {
        audioChunks.push(event.data);
      }
    };

    mediaRecorder.onstart = () => {
      statusText.textContent = "Status: recording...";
      startBtn.disabled = true;
      stopBtn.disabled = false;
      transcriptBox.value = "";
    };

    mediaRecorder.onstop = async () => {
      statusText.textContent = "Status: sending audio to backend...";

      const audioBlob = new Blob(audioChunks, {
        type: "audio/webm"
      });

      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");

      try {
        const response = await fetch("http://localhost:5000/stt", {
          method: "POST",
          body: formData
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.details || data.error || "Unknown error");
        }

        transcriptBox.value = data.transcript || "No transcript returned.";
        statusText.textContent = "Status: done";
      } catch (error) {
        console.error(error);
        statusText.textContent = "Status: error";
        transcriptBox.value = `Error: ${error.message}`;
      }

      startBtn.disabled = false;
      stopBtn.disabled = true;

      stream.getTracks().forEach(track => track.stop());
    };

    mediaRecorder.start();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Status: microphone access denied or unavailable";
  }
});

stopBtn.addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
});