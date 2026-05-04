import { crearStorage, removerStorage, usarStorage } from "@/utilities/localstorage/localstorage.utility";
import { configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import credenciales, { clearCredenciales, CRED_KEY, credencialesEmpty, setCredenciales } from "./states/credenciales.slice";
import medidorSlice from "./states/medidor.slice";
import user, { clearUser, setUser, USER_KEY, userEmpty } from "./states/user.slice";

export async function makeStore() {

    const preloadedCredenciales = (await usarStorage(CRED_KEY)) ?? credencialesEmpty;
    const preloadedUser = (await usarStorage(USER_KEY)) ?? userEmpty;

    const listener = createListenerMiddleware();

    listener.startListening({
        matcher: isAnyOf(setCredenciales, setUser),
        effect: async (_action, api) => {
            const state = api.getState();
            await Promise.all([
                crearStorage(CRED_KEY, state.credenciales),
                crearStorage(USER_KEY, state.user),
            ]);
        },
    });

    listener.startListening({
        matcher: isAnyOf(clearCredenciales, clearUser),
        effect: async () => {
            await Promise.all([removerStorage(CRED_KEY), removerStorage(USER_KEY)]);
        },
    });

    const store = configureStore({
        reducer: {
            credenciales,
            user,
            medidor: medidorSlice
        },
        preloadedState: {
            credenciales: preloadedCredenciales,
            user: preloadedUser,
        },
        middleware: (getDefault) => getDefault().concat(listener.middleware),
    });

    return store;
}