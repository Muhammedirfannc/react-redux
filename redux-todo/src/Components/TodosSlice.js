import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    items:[],
};

const todoSlice = createSlice({
    name:"todos",
    initialState,
    reducers:{
        addTodo:{
            reducer(state,action){
                state.items.push(action.payload);
            },
            prepare(text){
                return {
                    payload:{
                        id:nanoid(),
                        text,
                    },
                };
            },
        },
        deleteTodo(state,action){
            state.items.filter((todo)=>todo.id !== action.payload);
        },

        editTodo(state,action){
            const { id,newText } = action.payload;
            const todo = state.items.find((t)=>t.id === id)
            if(todo){
                todo.text = newText;
            }
        },
    },
});

export const {addTodo,deleteTodo,editTodo}=todoSlice.actions;
export default todoSlice.reducer;