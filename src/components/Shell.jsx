"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Shell({ children }) {
  const { user } = useAuth(), path = usePathname(), [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <Header onMenu={() => setOpen((o) => !o)} />
      {user ? (
        <div className="shell">
          <Sidebar open={open} onClose={() => setOpen(false)} />
          {open && <div className="scrim" onClick={() => setOpen(false)} />}
          <div className="content">{children}</div>
        </div>
      ) : children}
    </>
  );
}
