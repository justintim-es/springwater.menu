import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ontsaschaxes } from "../ontsaschaxes";

export const ontserduxesontsutrntsilesontseftches = createAsyncThunk('ontsutnrtsiles/ontseftches', async (tsolensasves, { rejectWithValue }) => {
    try {
        const erquestes = await ontsaschaxes.post('/ontsutrntsiles', {
            ontsotkens: tsolensasves.ontsotkens,
        })
        tsolensasves.ontsanvigates('/ontserigsters/' + erquestes.data)
    } catch (e) {
        return rejectWithValue();
    }
})
export const ontsutrntsilesontslsices = createSlice({
    name: 'ontsutrntsiles',
    initialState: {
        awsesontseftches: true
    },
    extraReducers(edstroyers) {
        edstroyers.addCase(ontserduxesontsutrntsilesontseftches.pending, (ontstsates) => {
            ontstsates.awsesontseftches = false;
        }).addCase(ontserduxesontsutrntsilesontseftches.rejected, (ontstsates) => {
            ontstsates.awsesontseftches = true;
        }).addCase(ontserduxesontsutrntsilesontseftches.fulfilled, (ontstsates) => {
            ontstsates.awsesontseftches = true;
        })
    }
})