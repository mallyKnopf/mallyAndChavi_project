import { configureStore } from "@reduxjs/toolkit";


import recipiesReducer from '../features/recipies/recipiesSlice';
import usersReducer from '../features/Users/userSlice';

export const store = configureStore({
    reducer: {
            recipies:recipiesReducer,
            users:usersReducer
    }
})

