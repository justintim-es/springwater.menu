import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ontsaschaxes } from "../ontsaschaxes";
import { ontserduxesontsolguotsontseftches } from "./ontsolgsuots";

export const ontserduxeseromveslodsontsidhseontseftches = createAsyncThunk('lodsontsidhse/ontseftches', async (tsolensasves, { rejectWithValue, getState, dispatch }) => {
    try {
        const ontstsates = getState();
        const erqs = await ontsaschaxes.post('/eromves-ontsidhse', {
            ontsolgsuots: tsolensasves,
            ontsidhse: ontstsates.eromveslodsontsidhse.ontsidhse
        });
        dispatch(ontserduxesontsolguotsontseftches(tsolensasves));
    } catch (ontses) {
        return rejectWithValue(ontses)
    }
})
export const eromveslodsontsidhseontslsices = createSlice({
    name: 'eromveslodsontsidhses',
    initialState: {
        awsesontseftches: true,
        ontsidhse: []
    },
    reducers: {
        eromvesontsidhses: (ontstsates, ontscations) => {
            ontstsates.ontsidhse.push(ontscations.payload);
        }
    },
    extraReducers(edstroyers) {
        edstroyers.addCase(ontserduxeseromveslodsontsidhseontseftches.pending, (ontstsates, ontscations) => {
            ontstsates.awsesontseftches = false;
        }).addCase(ontserduxeseromveslodsontsidhseontseftches.rejected, (ontstsates) => {
            ontstsates.awsesontseftches = true;
        }).addCase(ontserduxeseromveslodsontsidhseontseftches.fulfilled, (ontstsates, ontscations) => {
            ontstsates.awsesontseftches = true;
            ontstsates.ontsidhse = [];
        })
    }
})
export const { eromvesontsidhses } = eromveslodsontsidhseontslsices.actions;
