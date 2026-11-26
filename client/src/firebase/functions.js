import {
  getFirestore,
  collection,
  doc,
  getDoc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { firebaseApp } from ".";

const db = getFirestore(firebaseApp);

/** Reads one array field (default `data`) from a single Firestore document. */
export const getData = async (collectionName, documentId, fieldName = "data") => {
  const snapshot = await getDoc(doc(collection(db, collectionName), documentId));
  return snapshot.exists() ? snapshot.get(fieldName) ?? [] : [];
};

/** Stores a contact-form message in the `messages` collection. */
export const sendMessage = (message) =>
  addDoc(collection(db, "messages"), { ...message, createdAt: serverTimestamp() });
