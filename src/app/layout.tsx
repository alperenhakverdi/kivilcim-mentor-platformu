import type { Metadata } from "next";
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import { ChakraProvider } from '@/components/providers/ChakraProvider';
import { AuthProvider } from '@/hooks/useAuth';
import "./globals.css";

// Font variables removed - using Inter from @fontsource

export const metadata: Metadata = {
  title: "Kıvılcım - Akıllı Mentor Eşleştirme Platformu",
  description: "Kadınların kariyer gelişimini destekleyen AI destekli mentor-menti eşleştirme platformu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ChakraProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ChakraProvider>
      </body>
    </html>
  );
}
