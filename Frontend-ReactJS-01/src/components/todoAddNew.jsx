import '../styles/todo.css'
import { useState } from 'react'

const TodoNew = (props) => {
    const { onAddTodo } = props;
    const [name, setName] = useState('');

    const handleAddTodo = async () => {
        const value = name.trim();
        if (!value) return;
        try {
            await onAddTodo(value);
            setName('');
        } catch (error) {
            console.error('Failed to create todo:', error);
        }
    };

    // Hàm xử lý phím Enter
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAddTodo();
        }
    };

    return (
        <div className="flex gap-3 mb-10 w-full max-w-lg">
            {/* Todo input */}
            <input
                type="text"
                placeholder="What's on your mind?"
                value={name}
                className="todo-input flex-1 rounded-xl px-5 py-3 focus:outline-none"
                onChange={(e) => setName(e.target.value)}
                onKeyPress={handleKeyPress}
            />
            <button
                className="btn-primary cursor-pointer px-8 py-3 rounded-xl transform transition-all duration-300"
                onClick={handleAddTodo}
            >
                Add
            </button>
        </div>

    );
}

export default TodoNew;