import { createSelector } from "@reduxjs/toolkit";

const selectTodosState = (state) => state.todos;

export const selectTodos=createSelector(
    [selectTodosState],
    (todosState)=>todosState.items
);

export const selectTodoCount = createSelector(
    [selectTodos],
    (items)=>items.length
);