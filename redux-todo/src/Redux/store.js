import {configureStore} from "@reduxjs/toolkit";
import todosReducer from "../Components/TodosSlice.js";


const store = configureStore({
    reducer:{
        todos:todosReducer,   
    },
});

export default store;