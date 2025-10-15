import React, { useState } from "react";
import styles from "./index.css";

export default function Index() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Home: {count}</h1>
      <button className={styles["beauty-button"]} onClick={() => setCount(count + 1)}>增加</button>
    </>
  );
}
