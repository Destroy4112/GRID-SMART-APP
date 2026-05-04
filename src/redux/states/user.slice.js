import { createSlice } from "@reduxjs/toolkit";

export const USER_KEY = "@grid_usuario";
export const userEmpty = {};

const userSlice = createSlice({
    name: "user",
    initialState: userEmpty,
    reducers: {
        setUser: (_state, action) => action.payload,
        clearUser: () => userEmpty,
    },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
