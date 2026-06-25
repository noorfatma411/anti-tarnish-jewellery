import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingSupportButton from "@/components/layout/FloatingSupportButton";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingSupportButton />
    </>
  );
}
