import { createSlice } from "@reduxjs/toolkit";


//Define a type for the slice state
export interface ThemeState {
  value: boolean;
}

//Define the initial state using that type
const initialState: ThemeState = {
  value: false,
};

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  //write whatever you want to do with this state
  reducers: {
    toggleTheme: (state) => {
      state.value = !state.value;
    },
  },
});
export const { toggleTheme } = themeSlice.actions;

export default themeSlice.reducer;
