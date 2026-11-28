import "./globals.css";

export const metadata = {
  title: "Teethu Babu Attuluri | Senior RPA Support Engineer",
  description: "Senior RPA Support Engineer specializing in Blue Prism, UiPath, ITIL and enterprise production support.",
  icons: { icon: "/assets/portrait-icon.png" },
};

const initializeTheme = `
  try {
    const theme = localStorage.getItem("portfolio-theme");
    if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  } catch {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
