import { createSlice } from "@reduxjs/toolkit";
import AddRecipy from "./AddRecipy";

const initialState = {
    recipies: [
    
]


  
}


const recepiesSlice = createSlice({
    name: "recipies",
    initialState,
    reducers: {
        
        addRecipy:(state,action) => {

       const currentRecipy = action.payload;
       state.recipies.push(currentRecipy);

        },
        setRecipy:(state,action) => {

       const recipies = action.payload;
       state.recipies = recipies;

        }
        
    }

})

export const {addRecipy,setRecipy} = recepiesSlice.actions;
export default recepiesSlice.reducer;