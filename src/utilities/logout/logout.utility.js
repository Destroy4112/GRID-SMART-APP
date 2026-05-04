import { resetToAuth } from "@/navigation/AuthNavigation";
import { clearCredenciales } from "@/redux/states/credenciales.slice";
import { clearUser } from "@/redux/states/user.slice";
import { alertWarning } from "../alerts/Toast";
import { removerStorage } from "../localstorage/localstorage.utility";

let isLoggingOut = false;

export async function forceLogout(store, { showAlert = true } = {}) {
    if (isLoggingOut) return;
    isLoggingOut = true;
    try {
        if (showAlert) alertWarning('Token expirado. Por favor, inicie sesión de nuevo.');
        store.dispatch(clearCredenciales());
        store.dispatch(clearUser());
        await removerStorage('@grid_token');

        resetToAuth();
    } finally {
        isLoggingOut = false;
    }
}