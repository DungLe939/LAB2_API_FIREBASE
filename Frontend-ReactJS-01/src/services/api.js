import axios from "../middleware/axios.middleware";

const updateUserAPI = async (_id, props) => {
    try {
        const userPostAPI = `/v1/api/user/${_id}`;
        const result = await axios.put(userPostAPI, props);
        return result;
    } catch (error) {
        throw error;
    }
}
const showUserAPI = async () => {
    try {
        const userGetAPI = '/v1/api/user';
        const result = await axios.get(userGetAPI);
        return result;
    } catch (error) {
        throw error;
    }
}
const deleteUserAPI = async (id) => {
    try {
        const userGetAPI = '/v1/api/user';
        const result = await axios.delete(`${userGetAPI}/${id}`);
        return result;
    } catch (error) {
        throw error;
    }
}
export { updateUserAPI, showUserAPI, deleteUserAPI };