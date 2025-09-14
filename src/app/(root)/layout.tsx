import { Navbar, Footer, ToastProvider } from "@/components";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <Navbar />
      {children}
      <Footer />
    </ToastProvider>
  );
}
