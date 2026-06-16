# Bulgarian STT Assistant Demo

A small demo project that adds Bulgarian speech-to-text input to an AI assistant workflow.

The project uses a simple browser frontend for recording audio and a Node.js backend that sends the audio to Google Cloud Speech-to-Text.

## Purpose

This project demonstrates how Bulgarian voice input can be integrated into an AI assistant or chatbot system.

It was inspired by a real-world scenario where a chatbot needed Bulgarian voice input, but the main assistant platform did not provide suitable Bulgarian speech recognition support.

## Features

- Record audio from the browser using the MediaRecorder API
- Send recorded audio to a Node.js backend
- Convert Bulgarian speech to text using Google Cloud Speech-to-Text
- Return the transcript to the frontend
- Simple test interface for local demo purposes

## Tech Stack

- HTML
- JavaScript
- Node.js
- Express.js
- Multer
- Google Cloud Speech-to-Text

## Project Structure

```text
bulgarian-stt-assistant-demo/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── index.html
│   └── app.js
│
└── README.md
How It Works
The user records a short audio message in the browser.
The frontend creates a .webm audio file.
The audio file is sent to the backend through a POST request.
The backend sends the audio to Google Cloud Speech-to-Text.
Google returns the recognized Bulgarian transcript.
The transcript is displayed in the frontend.
Backend Setup

Go to the backend folder:

cd backend

Install dependencies:

npm install

Create a .env file based on .env.example:

PORT=5000
GOOGLE_APPLICATION_CREDENTIALS=./google-credentials.json

Add your Google Cloud service account credentials file inside the backend folder and name it:

google-credentials.json

Start the backend:

npm start

The backend should run on:

http://localhost:5000

Health check:

http://localhost:5000/health
Frontend Setup

Open the file:

frontend/index.html

in your browser.

Then:

Click Start Recording
Allow microphone access
Say a short sentence in Bulgarian
Click Stop Recording
Wait for the transcript
Notes

This is a portfolio demo project.

Real credentials, client data, logs, and private configuration files should not be committed to GitHub.

-Possible Future Improvements
-Add Watson Assistant web chat integration
-Add transcript auto-send to an assistant
-Add support for longer audio
-Add loading animation and better error handling
-Add Docker setup