import type { Metadata } from "next";
import "./globals.css";
import Providers from "./Provider";

export const metadata: Metadata = {
  title: "پنل چت ",
  description: "پنل چت پزشکان",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
