import AsyncStorage from "@react-native-async-storage/async-storage";

export const crearStorage = async (itemName, data) => {
  try {
    await AsyncStorage.setItem(itemName, JSON.stringify(data));
  } catch (e) {
    console.error(`Error al guardar ${itemName} en storage`, e);
  }
};

export const crearStorageString = async (itemName, data) => {
  try {
    await AsyncStorage.setItem(itemName, data);
  } catch (e) {
    console.error(`Error al guardar ${itemName} como string en storage`, e);
  }
};

export const removerStorage = async (itemName) => {
  try {
    await AsyncStorage.removeItem(itemName);
  } catch (e) {
    console.error(`Error al eliminar ${itemName} de storage`, e);
  }
};

export const usarStorage = async (itemName) => {
  try {
    const localstorageItem = await AsyncStorage.getItem(itemName);
    if (!localstorageItem) return null;
    return JSON.parse(localstorageItem);
  } catch (e) {
    console.error(`Error al parsear ${itemName} desde storage`, e);
    return null;
  }
};

export const usarStorageString = async (itemName) => {
  try {
    return await AsyncStorage.getItem(itemName);
  } catch (e) {
    console.error(`Error al obtener ${itemName} de storage`, e);
    return null;
  }
};
