import React from "react";
import AdminRouter from "../../Routes/AdminRouter";
import Navbar from "../Component/Navbar/Navbar";
import Sidebar from "../Component/Sidebar/Sidebar";
import Styles from "./AdminHomepage.module.css";

const AdminHomepage = () => {
  return (
    <div className={Styles.layout}>
      {/* Sidebar */}
      <aside className={Styles.sidebar}>
        <Sidebar />
      </aside>

      {/* Main */}
      <div className={Styles.main}>
        {/* Navbar */}
        <header className={Styles.navbar}>
          <Navbar />
        </header>

        {/* Page content */}
        <section className={Styles.content}>
          <AdminRouter />
        </section>
      </div>
    </div>
  );
};

export default AdminHomepage;