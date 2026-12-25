import React from "react";
import Shoprouter from "../../Routes/Shoprouter";
import Navbar from "../../Shop/Component/Navbar/Navbar";
import Styles from "./Shophomepage.module.css";
import { Card } from "@mui/material";

const Shophomepage = () => {
  return (
    <div className={Styles.shopMainContainer}>
      {/* Fixed Navbar */}
      <Navbar />

      {/* Page Content */}
      <div className={Styles.contentWrapper}>
          <Shoprouter />
      </div>
    </div>
  );
};

export default Shophomepage;