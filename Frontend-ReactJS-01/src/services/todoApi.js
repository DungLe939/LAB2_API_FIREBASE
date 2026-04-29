import axios from "../middleware/axios.middleware";

const listTodos = async () => {
    const result = await axios.get("/api/todos");
    return result?.data ?? result;
};

const createTodo = async (payload) => {
    const result = await axios.post("/api/todos", payload);
    return result?.data ?? result;
};

const updateTodo = async (id, payload) => {
    const result = await axios.put(`/api/todos/${id}`, payload);
    return result?.data ?? result;
};

const deleteTodo = async (id) => {
    const result = await axios.delete(`/api/todos/${id}`);
    return result?.data ?? result;
};

export { listTodos, createTodo, updateTodo, deleteTodo };
