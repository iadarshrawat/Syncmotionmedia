import "../styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import DecorativeElements from "@/components/background/DecorativeElements";
import SocialMediaBackground from "@/components/background/SocialMediaBackground";
import { ThemeProvider } from "./providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white dark:bg-black dark:text-white bg-white text-black relative">
        <ThemeProvider>
          <AnimatedBackground />
          <SocialMediaBackground />
          <DecorativeElements />
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}