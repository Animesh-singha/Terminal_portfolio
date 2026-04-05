import "./globals.css";
export const metadata = {
  title: "Animesh Singha | System Journey Portfolio",
  description: "Junior Software Developer focused on Backend & Deployment. From Code to Production.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-mono antialiased selection:bg-terminal-green selection:text-black">
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          <div className="scanline" />
        </div>
        {children}
      </body>
    </html>
  );
}
