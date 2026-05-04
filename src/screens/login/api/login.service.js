import { api } from "@/config/axios.config";
import { ENDPOINTS } from "@/models/endpoints/endpoints.model";

const URL = ENDPOINTS.LOGIN;

export const loginService = {

    async login(user) {
        try {
            const response = await api.post(URL, user);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
}