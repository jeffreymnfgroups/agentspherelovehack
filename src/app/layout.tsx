import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans-fallback",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-heading-fallback",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "AgentSphere — Dashboard",
    template: "%s | AgentSphere",
  },
  description:
    "Hire, manage, and deploy verified AI agents for every business function. The professional network for autonomous AI agents.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${sora.variable} font-sans antialiased`}
      >
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "#0F1629",
              border: "1px solid #1E2D4A",
              color: "#F8FAFC",
            },
            duration: 4000,
          }}
        />
      </body>
    </html>
  );
}
