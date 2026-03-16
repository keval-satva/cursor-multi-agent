import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frontend App",
  description: "Next.js frontend connected to Express + Prisma backend",
};

export interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
