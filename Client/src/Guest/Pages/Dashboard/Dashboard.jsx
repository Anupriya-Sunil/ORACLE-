import React, { useEffect, useState } from "react";
import Styles from "./Dashboard.module.css";
import { Link } from "react-router";

const Dashboard = () => {
  const [theme, setTheme] = useState("light");

  // load theme
  useEffect(() => {
    const saved = localStorage.getItem("guestTheme");
    const t = saved || "light";
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("guestTheme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div className={Styles.dashboard}>
      {/* Header */}
      <header className={Styles.header}>
        <div className={Styles.brand}>
          <div className={Styles.brandIcon}>⚡</div>
          <h2 className={Styles.logo}>ORACLE</h2>
        </div>

        <div className={Styles.headerRight}>
          <button className={Styles.themeBtn} onClick={toggleTheme} type="button">
            {theme === "light" ? "🌙 Dark" : "☀ Light"}
          </button>

          <Link to="/Login" className={Styles.loginbtn}>
            Login
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className={Styles.hero}>
        <div className={Styles.heroContent}>
          <div className={Styles.heroBadge}>AI • Forecasting • Analytics</div>

          <h1>Smart AI Business Forecasting</h1>
          <p>Predict sales, revenue and demand using advanced analytics.</p>

          <div className={Styles.heroBtns}>
            <button className={Styles.primaryBtn}>Try Demo</button>
            <button className={Styles.secondaryBtn}>Create Account</button>
          </div>

          <div className={Styles.heroStats}>
            <div className={Styles.statCard}>
              <h3>98%</h3>
              <span>Forecast Accuracy</span>
            </div>
            <div className={Styles.statCard}>
              <h3>2x</h3>
              <span>Faster Insights</span>
            </div>
            <div className={Styles.statCard}>
              <h3>24/7</h3>
              <span>Cloud Access</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={Styles.features}>
        <div className={Styles.sectionHead}>
          <h2>Our Features</h2>
          <p>Everything you need to forecast and grow confidently.</p>
        </div>

        <div className={Styles.featureGrid}>
          <div className={Styles.featureCard}>
            <div className={Styles.featureIcon}>📊</div>
            <h3>Sales Forecasting</h3>
            <p>Predict future product sales accurately.</p>
          </div>

          <div className={Styles.featureCard}>
            <div className={Styles.featureIcon}>💰</div>
            <h3>Revenue Forecasting</h3>
            <p>Estimate upcoming business income.</p>
          </div>

          <div className={Styles.featureCard}>
            <div className={Styles.featureIcon}>📦</div>
            <h3>Demand Prediction</h3>
            <p>Analyze customer demand trends.</p>
          </div>

          <div className={Styles.featureCard}>
            <div className={Styles.featureIcon}>☁</div>
            <h3>Cloud Access</h3>
            <p>Access data anytime, anywhere.</p>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className={Styles.demoSection}>
        <div className={Styles.sectionHead}>
          <h2>Try Demo Forecast</h2>
          <p>Upload a file and generate forecasting instantly.</p>
        </div>

        <div className={Styles.demoBox}>
          <label className={Styles.fileBox}>
            <input type="file" />
            <span>📁 Choose File</span>
          </label>

          <select className={Styles.select}>
            <option>Sales Forecast</option>
            <option>Revenue Forecast</option>
            <option>Demand Forecast</option>
          </select>

          <select className={Styles.select}>
            <option>1 Month</option>
            <option>2 Months</option>
            <option>3 Months</option>
          </select>

          <button className={Styles.primaryBtn}>Generate</button>
        </div>
      </section>

      {/* CTA */}
      <section className={Styles.cta}>
        <div className={Styles.ctaBox}>
          <h2>Start Growing Your Business Today 🚀</h2>
          <p>Get insights, reduce risk, and plan your inventory smartly.</p>
          <button className={Styles.primaryBtn}>Sign Up Free</button>
        </div>
      </section>

      {/* Footer */}
      <footer className={Styles.footer}>
        <div className={Styles.footercontainer}>
          <div className={Styles.footersection}>
            <h3>ORACLE</h3>
            <p>
              AI-powered business forecasting platform to predict sales,
              revenue and demand efficiently.
            </p>
          </div>

          <div className={Styles.footersection}>
            <h4>Features</h4>
            <ul>
              <li>Sales Forecasting</li>
              <li>Revenue Forecasting</li>
              <li>Demand Prediction</li>
              <li>Data Analytics</li>
            </ul>
          </div>

          <div className={Styles.footersection}>
            <h4>Contact</h4>
            <p>Email: support@oracle.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>

        <div className={Styles.footerbottom}>© 2026 Oracle | All Rights Reserved</div>
      </footer>
    </div>
  );
};

export default Dashboard;