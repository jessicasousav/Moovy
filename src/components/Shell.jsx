
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Shell({ children }) {
  const { user } = useAuth();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const isHome = path === "/";

  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <Header
        onMenu={() => setOpen((o) => !o)}
        showMenu={!!user && !isHome}
      />

      {user && !isHome ? (
        <div className="shell">
          <Sidebar
            open={open}
            onClose={() => setOpen(false)}
          />

          {open && (
            <div
              className="scrim"
              onClick={() => setOpen(false)}
            />
          )}

          <div className="content">
            <div className="content-main">
              {children}
            </div>
            <Footer />
          </div>
        </div>
      ) : (
        <>
          {children}
          <Footer />
        </>
      )}
    </>
  );
}
