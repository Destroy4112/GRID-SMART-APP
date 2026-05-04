import { useAppQuery, useAppSelector } from '@/hooks/useStore';
import { HomeService } from './home.service';

export default function apiQueryHome() {

    const rol = useAppSelector(state => state.credenciales.rol);
    const id = useAppSelector(state => state.user.id);

    const { data, isLoading } = useAppQuery({
        queryKey: ['medidores', rol, id],
        queryFn: () => {
            switch (rol) {
                case "Residencial":
                    return HomeService.getMedidoresResidenciales(id);
                default:
                    return HomeService.getMedidoresSede(id);
            }
        }
    });

    return {
        data,
        isLoading
    }
}
