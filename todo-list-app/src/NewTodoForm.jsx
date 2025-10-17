import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTodo } from './thunks'

import styled from 'styled-components';

const FormContainer = styled.div`
    background-color: #242424;
    border-radius: 10px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.9);
    padding: 16px;
`;

const TodoInput = styled.input`
    border: 1px solid transparent;
    border-radius: 10px 0 0 10px;
    display: inline-block;
    padding: 10px 15px;
    font-size: 1rem;
    -webkit-appearance: none;
`;

const CreateButton = styled.button`
    border: 1px solid transparent;
    border-radius: 0 10px 10px 0;
    cursor: pointer;
    display: inline-block;
    padding: 10px 15px;
    font-size: 1rem;
    -webkit-appearance: none;
`;

const Wrapper = styled.div`
    display: flex;
`;

const NewTodoForm = () => {
    const [inputValue, setInputValue] = useState('');
    const dispatch = useDispatch();

    return (
        <FormContainer>
            <Wrapper>
                <TodoInput 
                    id='new-todo-input'
                    type='text' 
                    value={inputValue} 
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <CreateButton 
                    onClick={() => {
                        dispatch(createTodo(inputValue));
                        setInputValue('');
                    }}
                >
                    Create Todo
                </CreateButton>
            </Wrapper>
        </FormContainer>
    );
};

export default NewTodoForm;