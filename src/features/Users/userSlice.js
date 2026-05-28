import { createSlice } from "@reduxjs/toolkit";
import { GrFavorite } from "react-icons/gr";

const initialState = {
    users:
        [
    
],
loggedInUser: null


}


const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        onUserLoggedIn:(state,action) => {

       const user = action.payload;

       
       state.loggedInUser = user;

        },
        onUserRegister:(state,action) => {

       const newuser = action.payload;
       state.users.push(newuser);
       state.loggedInUser = newuser;
        },
         updateUserPackage(state, action) {
      // action.payload צריך להכיל את החבילה החדשה
      state.userPackage = action.payload;
    },
    //     addFavoriteRec:(state,action) => {

    //    const recId = action.payload;
    //    const index = state.users.findIndex(u => u.id === state.loggedInUser.id)
    //    state.users[index].liks.push(recId);
    
    //    state.loggedInUser = state.users[index];
    //    state.loggedInUser.liks = [...state.loggedInUser.liks,recId] 
      
      
        // },
        onUserLoggedOut:(state) => {

       
       state.loggedInUser = null;

        },
    }

})

export const {
  onUserLoggedIn,
  onUserLoggedOut,
  updateUserPackage
} = usersSlice.actions;
export default usersSlice.reducer;