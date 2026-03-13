import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tấn Phú & Thu Cúc',
  description: 'Tấn Phú & Thu Cúc',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#000' }}>
        {children}
      </body>
    </html>
  );
}