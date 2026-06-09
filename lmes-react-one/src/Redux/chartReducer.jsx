import { createSlice } from "@reduxjs/toolkit";

const chartSlice = createSlice({
  name: "chart",
  initialState: {
    count: 0,
    productList: [],
  },
  reducers: {
    chartIncrease: (state) => {
      state.count += 1;
    },
    addtoChart: (state, action) => {
      return { ...state, productList: [...state.productList, action.payload] };
    },
  },
});

export const { chartIncrease, addtoChart } = chartSlice.actions;
export default chartSlice.reducer;
