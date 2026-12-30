import React from "react";
import Header from "./Header";
import Footer from "./Footer";
// import { Container } from "./Container";

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps): React.ReactNode {
  return (
    <div className={"flex min-h-screen flex-col"}>
      <Header />
      <main className="flex-1 dark:bg-black">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
