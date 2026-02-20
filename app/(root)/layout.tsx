import Header from "@/components/Header";
import { ReactNode } from "react";

function HomeLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <main>
      <Header />
      <div className="container py-10">{children}</div>
    </main>
  );
}

export default HomeLayout;
