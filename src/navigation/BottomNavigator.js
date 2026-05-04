import { useAppSelector } from '@/hooks/useStore';
import { PRIVATE_ROUTES } from '@/models/rutas/rutas.model';
import DiscoverScreen from '@/screens/discover/DiscoverScreen';
import HomeScreen from '@/screens/home/HomeScreen';
import MenuScreen from '@/screens/menu/MenuScreen';
import UsageScreen from '@/screens/usage/UsageScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function BottomNavigator() {
    const MyTabs = createBottomTabNavigator();
    const medidor = useAppSelector(state => state.medidor);
    const showDeviceTab = !!medidor;

    return (
        <MyTabs.Navigator
            initialRouteName={PRIVATE_ROUTES.DEVICES}
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName = 'home';

                    switch (route.name) {
                        case PRIVATE_ROUTES.DEVICES:
                            iconName = focused ? 'grid' : 'grid-outline';
                            break;
                        case PRIVATE_ROUTES.USAGE:
                            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
                            break;
                        case PRIVATE_ROUTES.DISCOVER:
                            iconName = focused ? 'compass' : 'compass-outline';
                            break;
                        case PRIVATE_ROUTES.MENU:
                            iconName = focused ? 'menu' : 'menu-outline';
                            break;
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: 'green',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <MyTabs.Screen name={PRIVATE_ROUTES.DEVICES} component={HomeScreen} options={{ title: 'Devices' }} />
            <MyTabs.Screen name={PRIVATE_ROUTES.USAGE} component={UsageScreen} options={{ title: 'Usage', tabBarButton: showDeviceTab ? undefined : () => null, tabBarItemStyle: showDeviceTab ? undefined : { display: 'none' } }} />
            <MyTabs.Screen name={PRIVATE_ROUTES.DISCOVER} component={DiscoverScreen} options={{ title: 'Discover' }} />
            <MyTabs.Screen name={PRIVATE_ROUTES.MENU} component={MenuScreen} options={{ title: 'Menu' }} />
        </MyTabs.Navigator>
    );
}
