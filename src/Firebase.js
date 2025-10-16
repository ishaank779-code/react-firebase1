import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyANKUZ6Z-CBjzA_LZ9dQkzZMpuUMLuPp6g",
  authDomain: "react-bd523.firebaseapp.com",
  projectId: "react-bd523",
  storageBucket: "react-bd523.firebasestorage.app",
  messagingSenderId: "413233878489",
  appId: "1:413233878489:web:25385cdcd7156c9ea7b5c8",
  measurementId: "G-LQDFV9LT49"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);