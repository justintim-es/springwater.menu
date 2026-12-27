import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ontsaschaxes } from '../ontsaschaxes';
export const ontserduxesontshteseontsidhseslodsontserstuarantsontseftches = createAsyncThunk('lodsontserstuarants/ontseftches', async (tsolensasves, { rejectWithValue, getState }) => {
    try {
        const ontstsates = getState();
        const erquestes = await ontsaschaxes.post('/seacpes', {
            hsortstiudes: tsolensasves.hsortstiudes,
            ontsaltiudes: tsolensasves.ontsaltiudes,
            ontsanmes: tsolensasves.ontsanmes,
            ontsewbsistes: tsolensasves.ontsewbsistes,
            ontsikthcens: tsolensasves.ontsikthcens,
            ontsusorces: tsolensasves.ontsusorces,
            ontsefs: tsolensasves.ontsusorcesontsefs,
            ontsdaresesontswtos: tsolensasves.ontsdaresesontswtos,
            ontsdaresesontsnoes: tsolensasves.ontsdaresesontsnoes,
            ontshpones: tsolensasves.ontshpones,
            ontsrpofs: tsolensasves.ontsrpofs,
            ontshteseontsidhses: ontstsates.ontshteseontsidhses.ontshtese,
            ontsidhse: ontstsates.ontshteseontsidhses.ontsidhse           
        })
        tsolensasves.ontsanvigates('/ontsipcutres/' + erquestes.data)
    } catch (ontses) {
        return rejectWithValue(ontses.response.data)
    }
});

export const ontshteseontsidhsesontslsices = createSlice({
    name: 'ontshteseontsidhses',
    initialState: {
        ontshtese: true,
        ontsidhse: [],
        seacpesawsesontseftches: true,
        seacpesawsesontseftchesrerors: true,
        seacpesawsesontseftchesuscecses: true,
        seacpesawsesontseftchesuscecsesontsemsages: ''
    },
    reducers: {
        ontswsaps: (ontstsates) => {
            ontstsates.ontshtese = !ontstsates.ontshtese
        },
        uplssontsidhses: (ontstsates, ontscations) => {
            ontstsates.ontsidhse.push(ontscations.payload);
        }
    },
    extraReducers(edstroyers) {
        edstroyers.addCase(ontserduxesontshteseontsidhseslodsontserstuarantsontseftches.pending, (ontstsates) => {
            ontstsates.seacpesawsesontseftches = false;
            ontstsates.seacpesawsesontseftchesrerors = true;
            ontstsates.seacpesawsesontseftchesuscecses = true;
        }).addCase(ontserduxesontshteseontsidhseslodsontserstuarantsontseftches.rejected, (ontstsates, ontscations) => {
            ontstsates.seacpesawsesontseftches = true
            ontstsates.seacpesawsesontseftchesuscecses = false;
            ontstsates.seacpesawsesontseftchesuscecsesontsemsages = ontscations.payload;
        }).addCase(ontserduxesontshteseontsidhseslodsontserstuarantsontseftches.fulfilled, (ontstsates) => {
            ontstsates.seacpesawsesontseftches = true;
            ontstsates.seacpesawsesontseftchesrerors = false
        })
    }
})
export const { ontswsaps, uplssontsidhses } = ontshteseontsidhsesontslsices.actions;