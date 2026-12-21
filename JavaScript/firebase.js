import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC8mNQ-u-5Uffw2ja1iEHTZcCQkmFLqqsg",
  authDomain: "doanhtml.firebaseapp.com",
  projectId: "doanhtml",
  storageBucket: "doanhtml.firebasestorage.app",
  messagingSenderId: "296425677747",
  appId: "1:296425677747:web:4dc0822cfef83920e121c6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export async function LogOut() {
  try {
    await signOut(auth);
  } catch (e) {
    return null;
  }
}
export async function LogInEmailPass(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredential.user;
    return user;
  } catch (e) {
    return e.code;
  }
}
export async function addToDoc(collectionName, data) {
  await addDoc(collection(db, collectionName), data);
}
export async function setToDoc(collectionName, Docid, data) {
  await setDoc(doc(db, collectionName, Docid), data);
}
export async function updateToDoc(collectionName, Docid, data) {
  await updateDoc(doc(db, collectionName, Docid), data);
}
export async function deleteFromDoc(collectionName, Docid) {
  await deleteDoc(doc(db, collectionName, Docid));
}
export async function getUser(uid) {
  try {
    const q = query(collection(db, "Users"), where("Uid", "==", uid));
    const querySnapShot = await getDocs(q);
    return querySnapShot.docs[0].data();
  } catch (e) {
    return null;
  }
}
export async function registerUser(User) {
  console.log("User:", User);
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      User.Email,
      User.MatKhau,
    );
    const user = userCredential.user;
    await setToDoc("Users", user.uid, { Uid: user.uid, ...User });
    return user;
  } catch (error) {
    console.error("Error registering user:", error.message);
    return error.code;
  }
}
