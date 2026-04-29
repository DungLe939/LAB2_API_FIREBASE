import { useState } from 'react';
import '../styles/todo.css'

const TodoShow = (props) => {
    const { data, onDeleteTodo, onToggleTodo, onUpdateTodo } = props;
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState("");

    const handleDelete = async (id) => {
        try {
            await onDeleteTodo(id);
        } catch (error) {
            console.error('Failed to delete todo:', error);
        }
    }

    const toggleTask = async (id, done) => {
        try {
            await onToggleTodo(id, !done);
        } catch (error) {
            console.error('Failed to update todo:', error);
        }
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditValue("");
    };

    const saveEdit = async (id) => {
        if (!editValue.trim()) return;
        try {
            await onUpdateTodo(id, editValue);
            setEditingId(null);
        } catch (error) {
            console.error('Failed to update name:', error);
        }
    };

    return (
        <div className="glass-card w-full max-w-2xl rounded-2xl p-8 border border-white/10">
            {!(data.length > 0) ? (
                <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-blue-500/10 rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2">No tasks yet</h3>
                    <p className="text-slate-400">Add your first task above to get started!</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {data.map((item) => {
                        const isEditing = editingId === item.id;
                        return (
                            <div key={item.id} className={`todo-item group flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${item.done
                                ? "done border-emerald-500/30 bg-emerald-500/5"
                                : "border-white/5 bg-white/5"
                                }`}>
                                {/* Checkbox */}
                                <div
                                    className={`cursor-pointer flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${item.done
                                        ? "bg-emerald-500 border-emerald-500 text-white shadow-lg"
                                        : "border-slate-500 group-hover:border-blue-400 hover:bg-blue-500/10"
                                        }`}
                                    onClick={() => toggleTask(item.id, item.done)}
                                >
                                    {item.done && (
                                        <svg className="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                </div>

                                {/* Task Text or Input */}
                                {isEditing ? (
                                    <input
                                        type="text"
                                        className="flex-1 bg-white/10 border border-blue-400/50 rounded-lg px-3 py-1 text-white outline-none focus:ring-2 ring-blue-400/20"
                                        value={editValue}
                                        onChange={(e) => setEditValue(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && saveEdit(item.id)}
                                        autoFocus
                                    />
                                ) : (
                                    <p className={`flex-1 font-medium transition-all duration-500 ${item.done
                                        ? "line-through text-slate-500 opacity-50 transform scale-95"
                                        : "text-slate-200 group-hover:text-white"
                                        }`}>
                                        {item.name}
                                    </p>
                                )}

                                {/* Action Buttons */}
                                <div className={`flex gap-2 transition-opacity duration-300 ${item.done ? "opacity-50" : "opacity-100"
                                    }`}>
                                    {isEditing ? (
                                        <>
                                            <button 
                                                onClick={() => saveEdit(item.id)}
                                                className="w-8 h-8 flex cursor-pointer items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </button>
                                            <button 
                                                onClick={cancelEdit}
                                                className="w-8 h-8 flex cursor-pointer items-center justify-center rounded-lg bg-white/10 text-slate-400 hover:bg-white/20 transition-all"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </>
                                    ) : (
                                        <button 
                                            className="w-8 h-8 flex cursor-pointer items-center justify-center rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-all duration-200 hover:scale-105"
                                            onClick={() => startEdit(item)}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        </button>
                                    )}
                                    {/* Delete Button */}
                                    <button
                                        className="w-8 h-8 flex items-center cursor-pointer justify-center rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all duration-200 hover:scale-105"
                                        onClick={() => handleDelete(item.id)}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>

                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default TodoShow;