import '../styles/todo.css'
import TodoNew from './todoAddNew';
import TodoShow from './todoShow';
import { useEffect, useState } from 'react';
import { createTodo, deleteTodo, listTodos, updateTodo } from '../services/todoApi';

const TodoComponent = () => {
    const [data, updateData] = useState([]);

    const loadTodos = async () => {
        try {
            const items = await listTodos();
            updateData(Array.isArray(items) ? items : []);
        } catch (error) {
            console.error('Failed to load todos:', error);
        }
    };

    useEffect(() => {
        loadTodos();
    }, []);

    const handleAddTodo = async (name) => {
        const created = await createTodo({ name });
        if (created) {
            updateData((prev) => [created, ...prev]);
        }
    };

    const handleToggleTodo = async (id, done) => {
        const updated = await updateTodo(id, { done });
        if (updated) {
            updateData((prev) => prev.map((item) => (item.id === id ? updated : item)));
        }
    };

    const handleUpdateTodo = async (id, name) => {
        const updated = await updateTodo(id, { name });
        if (updated) {
            updateData((prev) => prev.map((item) => (item.id === id ? updated : item)));
        }
    };

    const handleDeleteTodo = async (id) => {
        await deleteTodo(id);
        updateData((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="todo-page-bg flex flex-col items-center pt-20 pb-32 px-4 transition-colors duration-500">
            {/* Todo List */}

            <h1 className="text-5xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-2xl">
                Todo Flow
            </h1>


            <TodoNew onAddTodo={handleAddTodo} />

            <TodoShow 
                onDeleteTodo={handleDeleteTodo} 
                onToggleTodo={handleToggleTodo} 
                onUpdateTodo={handleUpdateTodo}
                data={data} 
            />
        </div>
    );
}

export default TodoComponent