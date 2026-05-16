"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1c3557" },
    secondary: { main: "#f28f3b" },
    background: { default: "#f7f4ef", paper: "#ffffff" },
    text: { primary: "#1b1a17", secondary: "#4e4a45" }
  },
  typography: {
    fontFamily: "var(--font-body)",
    h1: { fontFamily: "var(--font-heading)", fontWeight: 700 },
    h2: { fontFamily: "var(--font-heading)", fontWeight: 700 },
    h3: { fontFamily: "var(--font-heading)", fontWeight: 700 },
    h4: { fontFamily: "var(--font-heading)", fontWeight: 700 },
    h5: { fontFamily: "var(--font-heading)", fontWeight: 700 },
    h6: { fontFamily: "var(--font-heading)", fontWeight: 600 }
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: "0 18px 40px rgba(27, 26, 23, 0.08)" }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 }
      }
    }
  }
});
