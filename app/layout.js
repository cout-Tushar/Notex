import './globals.css';

export const metadata = {
  title: 'Notex - Simple Note Taking App',
  description: 'A clean and elegant note-taking application built with Next.js and MongoDB',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Favicon */}
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body className="antialiased bg-zinc-900 text-zinc-100">{children}</body>
    </html>
  );
}
