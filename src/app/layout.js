import './globals.css';

export const metadata = {
  title: 'KriptoScout | AI-Driven Crypto Analyzer',
  description: 'Platform intelijen pasar dan analitik prediktif berbasis kecerdasan buatan',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
