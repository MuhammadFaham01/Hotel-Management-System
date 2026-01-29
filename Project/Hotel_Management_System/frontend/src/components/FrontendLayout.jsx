// Layout.jsx
import React from "react";
import Header from "./header.jsx";
import Footer from "./footer.jsx";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet /> {/* Ye dynamically child routes ka content dikhayega */}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
