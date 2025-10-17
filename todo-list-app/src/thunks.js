import axios from 'axios';
import { loadingStarted, loadingCompleted, loadingFailed } from './loadingSlice';
import { todosUpdated } from './todosSlice';

export const loadTodos = () => async (dispatch) => {
    dispatch(loadingStarted());
    try {
        const response = await axios.get('/api/todos');
        const todos = response.data;
        console.log('Todos loaded:', todos);
        dispatch(loadingCompleted(todos));
    } catch (error) {
        dispatch(loadingFailed(error));
    }
}

export const createTodo = (newTodoText) => async (dispatch, getState) => {
    try {
        const response = await axios.post('/api/todos', { text: newTodoText });
        const newTodo = response.data;
        const updatedTodos = getState().todos.value.concat(newTodo);
        dispatch(todosUpdated(updatedTodos));
    } catch (error) {
        console.log('Error creating todo:', error);
    }
}

export const deleteTodo = (todoId) => async (dispatch, getState) => {
    try {
        await axios.delete(`/api/todos/${todoId}`);
        const updatedTodos = getState().todos.value.filter(todo => todo.id !== todoId);
        dispatch(todosUpdated(updatedTodos));
    } catch (error) {
        console.log('Error deleting todo:', error);
    }
}

export const markTodoAsComplete = (todoId) => async (dispatch, getState) => {
    try {
        await axios.put(`/api/todos/${todoId}`, { isCompleted: true });
        const updatedTodos = getState().todos.value.map(todo =>
            todo.id === todoId ? { ...todo, isCompleted: true } : todo
        );
        dispatch(todosUpdated(updatedTodos));
    } catch (error) {
        console.log('Error marking todo as complete:', error);
    }
}