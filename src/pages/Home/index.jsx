import React, { useState } from "react";
import styles from "./index.css";
import homeImg from "@/assets/home.jpg";

export default function Index() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Home: {count}</h1>
      <img src={homeImg} alt="home" className={styles.homeImg}/>
      {/* <div className={styles.homeBgImage}></div> */}
      <button className={styles.beautyButton} onClick={() => setCount(count + 1)}>增加</button>
    </>
  );
}
