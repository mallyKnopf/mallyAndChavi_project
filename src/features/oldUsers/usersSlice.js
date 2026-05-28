import { createSlice } from "@reduxjs/toolkit";
import { GrFavorite } from "react-icons/gr";

const initialState = {
    users:
        [
    {id:1, username:"משה לוי" ,email:"@@@", password:"1234" ,liks:[2]},
    {id:2, username:"חיים לוי" ,email:"ch@gmail.com", password:"1111",liks:[2]}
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
        addFavoriteRec:(state,action) => {

       const recId = action.payload;
       const index = state.users.findIndex(u => u.id === state.loggedInUser.id)
       state.users[index].liks.push(recId);
    
       state.loggedInUser = state.users[index];
    //    state.loggedInUser.liks = [...state.loggedInUser.liks,recId] 
      
      
        },
        onUserLoggedOut:(state) => {

       
       state.loggedInUser = null;

        },
    }

})

export const { onUserLoggedIn,addFavoriteRec,onUserLoggedOut,loggedInUser,onUserRegister} = usersSlice.actions;
export default usersSlice.reducer;