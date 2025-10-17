import { createStore } from "redux";
import reducer from "./reducers";

let store;

// 在模块化环境中， 有个全局对象是global
// 如果是客户端的话， global就是window, 服务器端的话就是nodeJS中的global对象
if (global.document) {
  store = createStore(
    reducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
  );
} else {
  store = createStore(reducer);
}

// store = createStore(reducer);
export default store;

