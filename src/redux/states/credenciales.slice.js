import { createSlice } from "@reduxjs/toolkit";

export const CRED_KEY = "@grid_credenciales";
export const credencialesEmpty = { id: 0, correo: "", rol: 0 };

const credencialesSlice = createSlice({
    name: "credenciales",
    initialState: credencialesEmpty,
    reducers: {
        setCredenciales: (_state, action) => action.payload,
        clearCredenciales: () => credencialesEmpty,
    },
});

export const { setCredenciales, clearCredenciales } = credencialesSlice.actions;
export default credencialesSlice.reducer;
