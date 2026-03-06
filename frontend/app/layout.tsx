import "./globals.css";
import { inter } from "./fonts";
import Providers from "./providers";
import LanguageButton from "../components/LanguageButton";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen text-black`}>
        <Providers>
          <LanguageButton />
          {children}
        </Providers>
      </body>
    </html>
  );
}