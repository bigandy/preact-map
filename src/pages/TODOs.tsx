// import '@styles/home.css';

import { useContext, useId, useRef } from 'preact/hooks';

import { AppState } from '@/index';
import { useSignal } from '@preact/signals';

import { For } from '@preact/signals/utils';


export function TodoPage() {
    const currentTodo = useSignal('');
    const inputRef = useRef(null);
    const { todos, addTodo, completedCount } = useContext(AppState);


    const handleCurrentTodo = (e) => {
        currentTodo.value = e.target.value;
    };

    const handleSubmit = e => {
        e.preventDefault();

        if (currentTodo.value === '') {
            return;
        }

        addTodo(currentTodo.value);

        currentTodo.value = '';

        inputRef?.current.focus();
    }




    return (
        <div class="todo">
            <h1>TODOs Page</h1>

            <form action="" onSubmit={handleSubmit}>
                <input type="text" value={currentTodo} onInput={handleCurrentTodo} ref={inputRef} />
                <button disabled={currentTodo.value === ''}>Add Todo</button>
            </form>

            <ul>
                <For each={todos} fallback={<li>No items</li>}>
                    {(item, index) => {
                        return (
                            <li>
                                <TodoItem key={index} {...item} />
                            </li>
                        )
                    }
                    }
                </For>
            </ul>

            <h2>Completed Todos: {completedCount}</h2>
        </div>
    );
}

const TodoItem = ({ completed, text, id }) => {
    const { editTodo, deleteTodo } = useContext(AppState);
    const open = useSignal(false);
    const dialogRef = useRef(null);

    const todoId = useId();


    const handleTodoClick = () => {
        editTodo(id, { completed: !completed, text })
    }

    const handleDelete = () => {


        open.value = true;
        dialogRef.current.open = true;
    }

    const handleConfirm = () => {
        deleteTodo(id);

        dialogRef.current.open = false;
    }

    const handleCancel = () => {

        dialogRef.current.open = false;
    }

    return (
        <div>
            <label htmlFor={todoId}>{text}</label>
            <input id={todoId} type="checkbox" checked={completed} onInput={handleTodoClick} />

            <button onClick={handleDelete}>Delete TODO</button>

            <dialog ref={dialogRef}>
                <h2>Do you want to delete this todo?</h2>

                <button onClick={handleConfirm}>Delete</button>
                <button onClick={handleCancel}>Cancel</button>
            </dialog>
        </div>
    )
}