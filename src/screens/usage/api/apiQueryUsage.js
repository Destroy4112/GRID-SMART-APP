import { useAppQuery } from "@/hooks/useStore";
import { getAllSeriesByField } from "./usage.service";

export default function apiQueryUsage(dispositivo, mode) {

    const { data, isLoading, refetch } = useAppQuery({
        queryKey: ["consumo-all", dispositivo, mode],
        queryFn: () => getAllSeriesByField(dispositivo, mode),
        enabled: !!dispositivo,
    });

    return {
        dataByField: data || {},
        isLoading,
        refetch
    };
}
