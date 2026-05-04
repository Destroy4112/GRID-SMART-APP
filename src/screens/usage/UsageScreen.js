import { useAppSelector } from '@/hooks/useStore';
import { Picker } from '@react-native-picker/picker';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import Chart from './components/Chart';
import useUsage from './hook/useUsage';

export default function UsageScreen() {

    const medidor = useAppSelector(state => state.medidor);
    const { dataByField, mode, handleChangeMode, isLoading, fields } = useUsage(medidor);

    if (isLoading && fields.length === 0) {
        return (
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#2563eb" />
                <Text>Cargando datos del medidor…</Text>
            </View>
        );
    }

    if (!isLoading && fields.length === 0) {
        return (
            <View className="flex-1 justify-center items-center p-6">
                <Text className="text-lg font-semibold text-gray-700 mb-2">Sin datos disponibles</Text>
                <Text className="text-gray-500 text-center">
                    No se encontraron datos en el rango seleccionado. Intenta cambiar el período de tiempo o
                    verifica la conexión del medidor.
                </Text>
            </View>
        );
    }

    const unit = 'W';

    return (
        <View className="flex-1 bg-gray-100">
            <Text className="text-lg font-semibold text-gray-700 mb-2">Consumo del medidor {medidor}</Text>
            <View className="bg-white p-3 mb-2">
                <Picker selectedValue={mode} onValueChange={handleChangeMode}>
                    <Picker.Item label="⚡ Tiempo Real" value="realtime" />
                    <Picker.Item label="📊 Por Día" value="day" />
                    <Picker.Item label="📈 Por Semana" value="week" />
                    <Picker.Item label="📅 Por Mes" value="month" />
                    <Picker.Item label="🗓️ Por Año" value="year" />
                </Picker>
            </View>

            {/* 👇 clave: rehacer celdas cuando cambie la data o el modo */}
            <FlatList
                data={fields}
                extraData={{ dataByField, mode }}
                keyExtractor={(field) => `${field}-${mode}`}
                renderItem={({ item }) => {
                    const series = Array.isArray(dataByField?.[item]) ? dataByField[item] : [];
                    return (
                        <View className="bg-white m-3 p-4 rounded-xl shadow">
                            <Text className="font-semibold text-lg mb-3">{item} ({unit})</Text>
                            <Chart data={series} mode={mode} title={item} unit={unit} height={300} />
                        </View>
                    );
                }}
                windowSize={5}
                removeClippedSubviews
            />
        </View>
    );
}
