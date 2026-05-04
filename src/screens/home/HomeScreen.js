import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';
import CardInfo from './components/CardInfo';
import CardsMedidores from './components/CardsMedidores';
import HomeSkeleton from './components/HomeSkeleton';
import useHome from './hook/useHome';

export default function HomeScreen() {

  const { medidores, isLoading, selectMedidor } = useHome();

  if (isLoading) {
    return (
      <HomeSkeleton cards={4} />
    );
  }

  return (
    <LinearGradient colors={['#f1f5f9', '#e2e8f0']} className="flex-1">
      <CardInfo count={medidores?.length} />
      <View className="flex-1 px-4">
        <CardsMedidores medidores={medidores} selectMedidor={selectMedidor} />
      </View>
    </LinearGradient>
  );
};