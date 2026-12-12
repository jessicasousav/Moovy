"use client";
import { useEffect, useState } from "react";
import { collection, onSnapshot, doc, setDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Filmes de cada usuário ficam em users/{uid}/movies no Firestore.
export function useMovies(user) {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    if (!user) return;
    return onSnapshot(collection(db, "users", user.uid, "movies"), (s) =>
      setMovies(s.docs.map((d) => d.data()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))));
  }, [user]);
  const save = (m) => setDoc(doc(db, "users", user.uid, "movies", m.id), JSON.parse(JSON.stringify(m)));
  const remove = (id) => deleteDoc(doc(db, "users", user.uid, "movies", id));
  return { movies, save, remove };
}
