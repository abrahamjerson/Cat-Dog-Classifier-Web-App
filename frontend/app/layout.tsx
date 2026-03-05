import "./globals.css";
import { inter } from "./fonts";
import { AppStateProvider } from "../lib/appState";

export const metadata = {
  title: "Cat vs Dog Classifier",
  description: "Upload an image and classify cat vs dog",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen text-black`}>
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
