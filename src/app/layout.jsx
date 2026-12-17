import "./globals.css";
import { Montserrat } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import Shell from "@/components/Shell";

const font = Montserrat({ subsets: ["latin"] });
export const metadata = { title: "Moovy", description: "Registre, avalie e comente os filmes que você já assistiu." };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={font.className}>
        <AuthProvider>
          <Shell>
            {children}
          </Shell>
        </AuthProvider>
      </body>
    </html>
  );
}
