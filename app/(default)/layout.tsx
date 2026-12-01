import "../globals.css";

export default function DefaultRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
