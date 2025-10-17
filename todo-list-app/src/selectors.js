import { createSelector } from '@reduxjs/toolkit';

export const getTodos = state => state.todos.value;
export const getTodosLoading = state => !state.loading.value.completed;

// Memoized selector, so they only rerun if there's a change in the value
export const getCompletedTodos = createSelector(
    [getTodos],
    todos => todos.filter(todo => todo.isCompleted)
);

export const getIncompleteTodos = createSelector(
    [getTodos],
    todos => todos.filter(todo => !todo.isCompleted)
);