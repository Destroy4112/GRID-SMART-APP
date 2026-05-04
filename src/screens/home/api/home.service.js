import { http } from "../../../config/axios.config";
import { ENDPOINTS } from "../../../models/endpoints/endpoints.model";

const URL = ENDPOINTS.RESIDENCIAL_MEDIDORES;
const URL2 = ENDPOINTS.SEDE_MEDIDORES;

export const HomeService = {

    async getMedidoresResidenciales(id) {
        try {
            const res = await http.get(URL + '/' + id);
            return res.data;
        } catch (error) {
            throw error;
        }
    },

    async getMedidoresSede(id) {
        try {
            const res = await http.get(URL2 + '/' + id);
            return res.data || [];
        } catch (error) {
            throw error;
        }
    }

}