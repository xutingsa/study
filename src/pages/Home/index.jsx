import React, { useState } from "react";
import styles from "./index.css";
import homeImg from "@/assets/home.jpg";
import { connect } from "react-redux";

 function Index({ number, onIncrease, onDecrease }) {
  //   const [count, setCount] = useState(0);
  return (
    <>
      <h1>Home: {number}</h1>
      <img src={homeImg} alt="home" className={styles.homeImg} />
      {/* <div className={styles.homeBgImage}></div> */}
      <button className={styles.beautyButton} onClick={onDecrease}>
        减少
      </button>
      <button className={styles.beautyButton} onClick={onIncrease}>
        增加
      </button>
    </>
  );
}

const mapStateToProps = (state) => ({
  number: state.counter,
});
const mapDispatchToProps = (dispatch) => ({
  onIncrease: () => dispatch({ type: "counter/increase" }),
  onDecrease: () => dispatch({ type: "counter/decrease" }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Index);