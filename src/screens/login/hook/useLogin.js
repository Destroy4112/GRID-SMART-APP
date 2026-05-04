import { useAppDispatch } from "@/hooks/useStore";
import { setCredenciales } from "@/redux/states/credenciales.slice";
import { setUser } from "@/redux/states/user.slice";
import { alertError, alertWarning } from "@/utilities/alerts/Toast";
import { crearStorageString } from "@/utilities/localstorage/localstorage.utility";
import { useState } from "react";
import apiQueryLogin from "../api/apiQueryLogin";

export default function useLogin() {

    const dispatch = useAppDispatch();

    const { loading, loginMutation } = apiQueryLogin();
    const [usuario, setUsuario] = useState(getUserEmpty());
    const [showPass, setShowPass] = useState(false);

    function getUserEmpty() {
        return {
            correo: "",
            password: ""
        }
    }

    const handleShowPass = () => setShowPass(!showPass);

    const handleChange = (name, value) => {
        setUsuario({ ...usuario, [name]: value });
    };

    const handleLogin = async () => {
        loginMutation(usuario, {
            onSuccess: async (response) => {
                if (response?.status) {
                    dispatch(setCredenciales(response.credenciales));
                    dispatch(setUser(response.usuario));
                    await crearStorageString("@grid_token", response.token);
                } else {
                    response.errors.forEach((error) => alertWarning(error));
                }
            },
            onError: (error) => { alertError(error) }
        });
    }

    return {
        loading,
        usuario,
        showPass,
        handleShowPass,
        handleChange,
        handleLogin
    };

}
