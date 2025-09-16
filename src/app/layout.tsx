import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { Tooltip } from 'react-tooltip';
import { RouterProvider } from "@/components/Router";
import { ThemeProvider } from "next-themes";
import { NotificationProvider } from "@/components/NotificationPanel";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "@/contexts/authcontext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quronest | Your all in one study companion",
  description: "Create your learning path today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" style={{ colorScheme: "light" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light" // Always start light
          enableSystem={true} // Ignore OS preference
        >
          <AuthProvider>
            <NotificationProvider>
              <RouterProvider>
                {/* Navbar component  */}
                <NavBar />

                {children}

                <ToastContainer
                  position="top-center"
                  hideProgressBar
                  theme="dark"
                  autoClose={3000}
                />
              </RouterProvider>
            </NotificationProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
