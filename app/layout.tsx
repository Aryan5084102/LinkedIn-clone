import Theme from "@/components/Theme";

export const metadata = {
  title: 'LinkedIn Clone',
  description: 'Built with Next.js and MUI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Theme>
          {children}
        </Theme>
      </body>
    </html>
  );
}