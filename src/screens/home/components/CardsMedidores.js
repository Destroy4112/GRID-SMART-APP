import { LinearGradient } from 'expo-linear-gradient';
import { Activity, ChevronRight, Sun, Zap } from 'lucide-react-native';
import { Settings, Text, TouchableOpacity, View } from 'react-native';

export default function CardsMedidores({ medidores = [], selectMedidor }) {

    const meterConfig = {
        Consumo: {
            icon: Zap,
            gradientColors: ['#ef4444', '#f97316'],
            colorClass: 'text-red-600',
            bgPillClass: 'bg-red-50',
            borderClass: 'border-red-100',
        },
        Generación: {
            icon: Sun,
            gradientColors: ['#10b981', '#22c55e'],
            colorClass: 'text-emerald-600',
            bgPillClass: 'bg-emerald-50',
            borderClass: 'border-emerald-100',
        },
        Control: {
            icon: Settings,
            gradientColors: ['#3b82f6', '#6366f1'],
            colorClass: 'text-blue-600',
            bgPillClass: 'bg-blue-50',
            borderClass: 'border-blue-100',
        },
        Medición: {
            icon: Activity,
            gradientColors: ['#a855f7', '#ec4899'],
            colorClass: 'text-purple-600',
            bgPillClass: 'bg-purple-50',
            borderClass: 'border-purple-100',
        },
    };

    return (
        <View className="py-6">
            {medidores.map((medidor) => {

                const config = meterConfig[medidor.tipo] || meterConfig['Medición'];
                const IconComponent = config.icon;

                return (
                    <TouchableOpacity className="mb-3" activeOpacity={0.7} onPress={() => selectMedidor(medidor.identificador)} key={medidor.identificador}>
                        <View className={`bg-white/90 border ${config.borderClass} rounded-2xl p-4`}>
                            <View className="flex-row items-center justify-between">
                                <View className="flex-row items-center flex-1 mr-4">
                                    <LinearGradient colors={config.gradientColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} className="p-3" style={{ borderRadius: 12 }}>
                                        <IconComponent size={24} color="white" strokeWidth={2} />
                                    </LinearGradient>

                                    <View className="flex-1 ml-4">
                                        <View className="flex-row items-center mb-1">
                                            <Text className="font-semibold text-slate-800 text-lg flex-1" numberOfLines={1}>
                                                {medidor.nombre}
                                            </Text>
                                        </View>

                                        <View className="flex-row items-center justify-between">
                                            <Text className="text-slate-500 text-sm font-mono">ID: {medidor.identificador}</Text>
                                            <View className={`${config.bgPillClass} px-3 py-1 rounded-full ml-2`}>
                                                <Text className={`text-xs font-medium ${config.colorClass}`}>{medidor.tipo}</Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                <View className="justify-center">
                                    <ChevronRight size={20} color='#94a3b8' strokeWidth={2} />
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    )
}