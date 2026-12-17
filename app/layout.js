import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ClientEffects from "../components/ClientEffects";

export const metadata = {
  metadataBase: new URL("https://brandonmouton.com"),
  title: {
    default: "Brandon Mouton | Strategic Advisory for Executive Leaders",
    template: "%s | Brandon Mouton",
  },
  description:
    "Framework-driven strategic advisory that sharpens your thinking, amplifies your influence, and accelerates your career, built on 20+ years of leadership experience.",
  openGraph: {
    title: "Brandon Mouton | Strategic Advisory for Executive Leaders",
    description:
      "Framework-driven strategic advisory that sharpens your thinking, amplifies your influence, and accelerates your career.",
    url: "https://brandonmouton.com",
    siteName: "Brandon Mouton",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
        <ClientEffects />
      </body>
    </html>
  );
}
