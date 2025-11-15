
import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { UserActionsProvider } from '@/context/UserActionsContext';
import { Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Shortstack',
  description: 'Creative Short Videos',
  themeColor: '#A020F0',
};

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", poppins.variable)}>
      <body>
        <UserActionsProvider>
          {children}
          <Toaster />
        </UserActionsProvider>
      </body>
    </html>
  );
}
