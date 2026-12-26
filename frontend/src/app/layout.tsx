import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GetMyServ — Request a Quote',
  description: 'Post service requests in AED and compare quotes from local providers.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

