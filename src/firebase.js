import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// 这里将填入您的真实配置
export const firebaseConfig = {
  apiKey: "AIzaSyCM--ljalWe0RTFTBmEMYfbqWyuseIvQ2s",
  authDomain: "footprint-a.firebaseapp.com",
  projectId: "footprint-a",
  storageBucket: "footprint-a.firebasestorage.app",
  messagingSenderId: "877433912597",
  appId: "1:877433912597:web:8661829b2710a3fcf8bd1c",
  measurementId: "G-Q83X6P9CH7"
};

// 只有在配置填好后才初始化
let app, auth, db, googleProvider;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
} catch (error) {
  console.warn("Firebase config is incomplete.");
}

export { auth, db, googleProvider };
