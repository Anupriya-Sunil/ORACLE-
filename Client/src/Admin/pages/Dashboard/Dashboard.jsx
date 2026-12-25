import { CardMedia } from '@mui/material'
import React from 'react'
import './Dashboard.module.css'
import Styles from './Dashboard.module.css'
function Stat({title, value, percent}) {
  return (
      <div className={Styles.statcard}>
        <p>{value}</p>
        <span>{title}</span>
        <strong>{percent}</strong>
      </div>
      );
    }

function Transaction({id, user, date, amount}) {
  return (
      <div className={Styles.transactions}>
        <div>
          <h4>{id}</h4>
          <p>{user}</p>
        </div>
        <span>{date}</span>
        <button>{amount}</button>
      </div>
  );
}

const Dashboard = () => {


  return (
    <>
       
        {/* Main */}
        <main className={Styles.main}>
          {/* Header */}
          <header className={Styles.topbar}>
            <h1>DASHBOARD</h1>
            <button className={Styles.downloadbtn}>⬇ Download Reports</button>
          </header>
          <p className={Styles.subtitle}>Welcome to your dashboard</p>

          {/* Stat Cards */}
          <div className={Styles.stats}>
            <Stat title="Emails Sent" value="12,361" percent="+14%" />
            <Stat title="Sales Obtained" value="431,225" percent="+21%" />
            <Stat title="New Clients" value="32,441" percent="+5%" />
            <Stat title="Traffic Received" value="1,325,134" percent="+43%" />
          </div>

          {/* Content */}
          <div className={Styles.content}>
            {/* Chart */}
            <div className={Styles.chart}>
              <h3>Revenue Generated</h3>
              <h2>$59,342.32</h2>
           
              <CardMedia
                component="img"
                alt="green iguana"
                image="https://media.giphy.com/media/6dRsQSNHU3Cla/giphy.gif"
                />
            </div>

            {/* Transactions */}
            <div className={Styles.transactions}>
              <h3>Recent Transactions</h3>

              <Transaction id="01e4dsa" user="johndoe" date="2021-09-01" amount="$43.95" />
              <Transaction id="0315dsa" user="jackdower" date="2022-04-01" amount="$133.45" />
              <Transaction id="01e4dsa" user="aberdohnny" date="2021-09-01" amount="$43.95" />
            </div>
          </div>
        </main>
   
    </>
    );
}

export default Dashboard