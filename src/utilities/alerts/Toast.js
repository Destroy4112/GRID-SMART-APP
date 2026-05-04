import Toast from "react-native-toast-message";

export const alertSuccess = (message) => {
    Toast.show({
        type: 'success',
        position: 'top',
        text1: '¡Éxito!',
        text2: message,
        visibilityTime: 7000,
        topOffset: 60,
    });
};

export const alertWarning = (message) => {
    Toast.show({
        type: 'info',
        position: 'top',
        text1: 'No completado',
        text2: message,
        visibilityTime: 7000,
        topOffset: 60,
    });
};

export const alertError = (message) => {
    Toast.show({
        type: 'error',
        position: 'top',
        text1: 'Error',
        text2: message,
        visibilityTime: 7000,
        topOffset: 60,
    });
};
