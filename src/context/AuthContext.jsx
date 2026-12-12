"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut, updateProfile, updatePassword, deleteUser } from "firebase/auth";
import { auth } from "@/lib/firebase";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
const M = {
  "auth/invalid-credential": "Email ou senha incorretos.", "auth/email-already-in-use": "Este email já está cadastrado.",
  "auth/weak-password": "A senha precisa ter ao menos 6 caracteres.", "auth/invalid-email": "Email inválido.",
  "auth/popup-closed-by-user": "Login com Google cancelado.", "auth/requires-recent-login": "Por segurança, saia e entre novamente para fazer isso.",
};
export const friendly = (e) => M[e.code] || e.message || "Algo deu errado.";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = carregando, null = deslogado
  const [, tick] = useState(0);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  const v = {
    user,
    register: async (name, email, pw) => { const c = await createUserWithEmailAndPassword(auth, email, pw); await updateProfile(c.user, { displayName: name }); tick((n) => n + 1); },
    login: (email, pw) => signInWithEmailAndPassword(auth, email, pw),
    google: () => signInWithPopup(auth, new GoogleAuthProvider()),
    logout: () => signOut(auth),
    update: async (name, pw) => { if (name && name !== user.displayName) await updateProfile(user, { displayName: name }); if (pw) await updatePassword(user, pw); tick((n) => n + 1); },
    remove: () => deleteUser(user),
  };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export function useRequireAuth() {
  const a = useAuth(), r = useRouter();
  useEffect(() => { if (a.user === null) r.replace("/login"); }, [a.user, r]);
  return a;
}
