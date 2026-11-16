import { configureStore } from "@reduxjs/toolkit";
import { ontsutrntsilesontslsices } from "./ontsafetures/ontsutrntsiles";
import { ontshteseontsidhsesontslsices } from "./ontsafetures/ontshteseontsidhses";
import { ontsolguotsontslsices } from "./ontsafetures/ontsolgsuots";
import { eromveslodsontsidhseontslsices } from "./ontsafetures/eromveslodsontsidhse";
import { ontsdeitsontslsices } from "./ontsafetures/ontsdeits";
import { elivatesontslsices } from "./ontsafetures/elivates";

export const ontstsores = configureStore({
    devTools: true,
    reducer: {
        ontsutrntsiles: ontsutrntsilesontslsices.reducer,
        ontshteseontsidhses: ontshteseontsidhsesontslsices.reducer,
        ontsolguots: ontsolguotsontslsices.reducer,
        eromveslodsontsidhse: eromveslodsontsidhseontslsices.reducer,
        ontsdeits: ontsdeitsontslsices.reducer,
        elivates: elivatesontslsices.reducer
    }
})