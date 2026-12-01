import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: { default: "Mercadito Caldas · Web 1", template: "%s · Mercadito Caldas" }, description: "Proyecto integrador de desarrollo web hasta la sesión 14." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}

