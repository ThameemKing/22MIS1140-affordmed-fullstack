import type { ReactNode } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google";
import { theme } from "../styles/theme";
import "./globals.css";

export const metadata = {
  title: "AffordMed Notifications",
  description: "Campus notification dashboard"
};

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading"
});
const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
});

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <div className="app-shell">
            <div className="ambient-orb orb-a" />
            <div className="ambient-orb orb-b" />
            <div className="ambient-grid" />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
