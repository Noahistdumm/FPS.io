import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyATET7R0SplwxV3XBRbtYi5EFIRIEEQUDE",
  authDomain: "fpsio-ecd0d.firebaseapp.com",
  databaseURL: "https://fpsio-ecd0d-default-rtdb.firebaseio.com",
  projectId: "fpsio-ecd0d",
  storageBucket: "fpsio-ecd0d.appspot.com",
  messagingSenderId: "1034267085728",
  appId: "1:1034267085:web:e9a9080faa84090fc5b2c5"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
