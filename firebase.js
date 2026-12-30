
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-ai.js";

// Firebase Console'daki kendi firebaseConfig bilgilerini buraya koy.
const firebaseConfig = {
  apiKey: AIzaSyBiL2Tr2Pvzv_VN2j2WBl2oZVn8cR5wkKM,
  authDomain: cano-dd4eb.firebaseapp.com,
  projectId: cano-dd4eb,
  storageBucket: cano-dd4eb.firebasestorage.app,
  messagingSenderId: 518408616575,
  appId: 1:518408616575:web:659427dc425cb53d98dd4a
};

const app = initializeApp(firebaseConfig);
const ai = getAI(app, {
  backend: new GoogleAIBackend()
});

const model = getGenerativeModel(ai, {
  model: "gemini-2.5-flash"
});

export async function askCano(message) {
  const result = await model.generateContent(message);
  return result.response.text();
}
