import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey : "AIzaSyByGptk6KFXL4njy4LSe5ZMfAG3kSlXvqs",
  authDomain : "swagro-7305.firebaseapp.com",
  projectId : "swagro-7305",
  storageBucket : "swagro-7305.firebasestorage.app",
  messagingSenderId : "79843466735",
  appId : "1:79843466735:web:7a0a67f80e2c09c3acea1a"
};

const app = initializeApp (firebaseConfig);

export default app;