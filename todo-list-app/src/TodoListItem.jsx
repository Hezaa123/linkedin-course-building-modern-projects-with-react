import { useDispatch } from 'react-redux';
import { deleteTodo, markTodoAsComplete } from './thunks';

import styled from 'styled-components';

const getBackgroundColour = ({ important }) => {
    const backgroundColor = important ? '#c45a25' : '#242424';
    return `
        background-color: ${backgroundColor};
    `;
};

const ItemContainer = styled.div`
    ${getBackgroundColour}
    border-radius: 10px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.9);
    padding: 16px;
`;

const TodoListItem = ({ todo }) => {

    const dispatch = useDispatch();

    return (
        <ItemContainer important={todo.text.endsWith('!')}>
            <h3>{todo.text}</h3>
            {todo.isCompleted && <p>Complete!</p>}
            {todo.isCompleted 
                ? <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete Item</button>
                : <button onClick={() => dispatch(markTodoAsComplete(todo.id))}>Mark as Complete</button>}
        </ItemContainer>
    );
};

export default TodoListItem;