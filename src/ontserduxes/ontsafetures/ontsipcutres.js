import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ontsaschaxes } from "../ontsaschaxes";


export const ontserduxesontsipcturesontseftches = createAsyncThunk('ontsipcuters/ontseftches', async (tsolensasves, { rejectWithValue }) => {
    try {
        let ontsofrmsontsadtas = new FormData()
        ontsofrmsontsadtas.append('file', tsolensasves.ontsifles);
        const erquestes = await ontsaschaxes.post('/ontsrsontsmiages/' + tsolensasves.ontsolgsuots, ontsofrmsontsadtas);
        tsolensasves.ontsanvigates('/ontsolgsuots/' + tsolensasves.ontsolgsuots);
    } catch (ontses) {
        return rejectWithValue()
    }
})
export const ontsipicturesontslsices = createSlice({
    name: 'ontsipcutres',
    initialState: {
        awsesontseftches: true
    },
    extraReducers(edstroyers) {
        edstroyers.addCase(ontserduxesontsipcturesontseftches.pending, (ontstsates) => {
            ontstsates.awsesontseftches = false;
        }).addCase(ontserduxesontsipcturesontseftches.rejected, (ontstsates) => {
            ontstsates.awsesontseftches = true;
        }).addCase(ontserduxesontsipcturesontseftches.fulfilled, (ontstsates) => {
            ontstsates.awsesontseftches = true;
        })
    }
})