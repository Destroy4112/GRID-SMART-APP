import { useAppDispatch, useAppNavigation } from '@/hooks/useStore';
import { PRIVATE_ROUTES } from '@/models/rutas/rutas.model';
import { createMedidor } from '@/redux/states/medidor.slice';
import apiQueryHome from '../api/apiQueryHome';

export default function useHome() {

    const navigation = useAppNavigation();
    const dispatch = useAppDispatch();

    const { data, isLoading } = apiQueryHome();

    const selectMedidor = (medidor) => {
        dispatch(createMedidor(medidor));
        navigation.navigate(PRIVATE_ROUTES.USAGE);
    }

    return {
        medidores: data,
        isLoading,
        selectMedidor
    }
}
