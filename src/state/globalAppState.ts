import { computed, effect, signal } from '@preact/signals';

import { getLocalStorageValue, setLocalStorageValue } from '@/utils/localStorage';

const showDoubledKey = 'showDoubled';
const countKey = 'count';
const todosKey = 'todos';


const initialDoubledState = getLocalStorageValue(showDoubledKey, false) === "true";
const initialCountState = +getLocalStorageValue(countKey, 0);

const todosArray = [{ text: 'this is an example', completed: false, id: crypto.randomUUID(), }]

const initialTodos = JSON.parse(getLocalStorageValue(todosKey, todosArray));

export function createAppState() {
    const count = signal(initialCountState);
    const showDoubled = signal(initialDoubledState);
    const todos = signal(initialTodos);

    const doubled = computed(() => count.value * 2);

    const output = computed(() => showDoubled.value ? doubled.value : count.value);

    const incrementCount = () => {
        count.value++;
    }

    const addTodo = (text) => {
        todos.value = [...todos.value, { id: crypto.randomUUID(), text, completed: false }]
    }

    const editTodo = (id, ...rest) => {
        todos.value = todos.value.map((todo) => {
            if (todo.id === id) {
                return {
                    ...rest[0],
                    id: todo.id,
                }
            }

            return todo;
        })
    }

    const deleteTodo = (id) => {
        todos.value = todos.value.filter((todo) => {
            return todo.id !== id;
        })
    }

    effect(() => {
        setLocalStorageValue(showDoubledKey, showDoubled.value.toString());
    })


    effect(() => {
        setLocalStorageValue(countKey, count.value.toString())
    })

    effect(() => {
        setLocalStorageValue(todosKey, JSON.stringify(todos.value))
    })

    const completedCount = computed(() => {
        return todos.value.filter(todo => todo.completed).length;
    });

    return { output, showDoubled, incrementCount, todos, addTodo, editTodo, completedCount, deleteTodo };
}