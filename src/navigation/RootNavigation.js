import Header from "@/components/layouts/header/Header";
import { useAppSelector } from "@/hooks/useStore";
import { PRIVATE_ROUTES, PUBLIC_ROUTES } from "@/models/rutas/rutas.model";
import LoginScreen from "@/screens/login/LoginScreen";
import { createStackNavigator } from "@react-navigation/stack";
import BottomNavigator from "./BottomNavigator";
import { styles } from "./styles";


export default function RootNavigation() {

    const Stack = createStackNavigator();
    const usuario = useAppSelector(state => state.user);

    return (
        <Stack.Navigator>
            {!usuario.id ?
                <Stack.Screen name={PUBLIC_ROUTES.LOGIN} component={LoginScreen} options={{ headerShown: false }} />
                :
                <Stack.Screen name={PRIVATE_ROUTES.BOTOM_TABS} component={BottomNavigator} options={{
                    headerTitle: () => <Header />, headerStyle: styles.headerStyle, headerLeft: () => null, gestureEnabled: false,
                    headerTitleAlign: 'center'
                }} />
            }
        </Stack.Navigator>
    );


}