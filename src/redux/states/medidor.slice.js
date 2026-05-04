const { createSlice } = require("@reduxjs/toolkit");

const initialState = "";

export const medidorSlice = createSlice({
    name: 'medidor',
    initialState,
    reducers: {
        createMedidor: (_state, action) => action.payload,
        deleteMedidor: () => initialState
    },
});

export const { createMedidor, deleteMedidor } = medidorSlice.actions;
export default medidorSlice.reducer;