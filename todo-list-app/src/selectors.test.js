import { getCompletedTodos } from './selectors.js';

const testGetCompletedTodos = () => {
    const state = {
        todos: {
            value: [
                { text: 'Learn React', isCompleted: true },
                { text: 'Learn Redux', isCompleted: false }
            ]
        }
    };

    const completedTodos = getCompletedTodos(state);

    if (completedTodos.length === 1 && completedTodos[0].text === 'Learn React') {
        console.log('The getCompletedTodos selector works!');
    } else {
        throw new Error('The getCompletedTodos selector is broken');
    }
}

testGetCompletedTodos();