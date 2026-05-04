import { URL_BACK } from "@/models/endpoints/endpoints.model";
import axios from "axios";

export const http = axios.create({ baseURL: `${URL_BACK}/api/` });
export const api = axios.create({ baseURL: `${URL_BACK}/api/` });