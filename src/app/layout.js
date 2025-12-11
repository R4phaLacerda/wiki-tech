import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import styles from "./layout.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mini Wiki Tech",
  description: "Mini Wiki de Tecnologia com pesquisa de frameworks, bibliotecas e Next.js 15",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <nav className={styles.navbar}>
          <div className={styles.navContainer}>
            <Link href="/" className={styles.logo}>
              📚 Wiki Tech
            </Link>
            <ul className={styles.navLinks}>
              <li>
                <Link href="/">Início</Link>
              </li>
              <li>
                <Link href="/frameworks">Frameworks</Link>
              </li>
              <li>
                <Link href="/bibliotecas-estilos">Bibliotecas de Estilos</Link>
              </li>
              <li>
                <Link href="/nextjs-15">Next.js 15</Link>
              </li>
              <li>
                <Link href="/arquivos-especiais">Arquivos Especiais</Link>
              </li>
            </ul>
          </div>
        </nav>
        <main className={styles.main}>
          {children}
        </main>
        <footer className={styles.footer}>
          <p>&copy; 2025 Mini Wiki Tech. Desenvolvido com Next.js 15 e React 19.</p>
        </footer>
      </body>
    </html>
  );
}
