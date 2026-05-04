import { useAppMutation } from "@/hooks/useStore";
import { loginService } from "./login.service";

export default function apiQueryLogin() {

    const { mutate: loginMutation, isPending } = useAppMutation({
        mutationFn: loginService.login,
    });

    return {
        loading: isPending,
        loginMutation
    }
}