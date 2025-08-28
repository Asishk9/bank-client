import React from "react";
import Footer from "./Footer";
import Navcomponent from "./NavComponent";

const Layout = ({ children }) => {
  

  return (
    <>
      <Navcomponent />
     
      <div className="content">{children}</div>
      <Footer />
    </>
  );
};

export default Layout;