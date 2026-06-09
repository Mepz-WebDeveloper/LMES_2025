import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./reducer";
import chartReducer from "./chartReducer";
const CounterStore = configureStore({
  reducer: {
    counter: counterReducer,
    chart: chartReducer,
  },
});

export default CounterStore;
