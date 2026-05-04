import { IMAGEN } from '@/assets/img/imagen'
import { LinearGradient } from 'expo-linear-gradient'
import { Image, Text, View } from 'react-native'

export default function HeaderLogin() {
    return (
        <View className="relative h-80 items-center justify-center">
            <LinearGradient
                colors={['rgba(16,185,129,0.2)', 'rgba(37,99,235,0.3)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={{ position: 'absolute', inset: 0 }}
            />
            <View className="items-center z-10">
                <View className="bg-white/80 rounded-full">
                    <Image source={IMAGEN.LOGO} className="w-28 h-28" resizeMode='contain' />
                </View>
                <View className="items-center mt-4">
                    <Text className="text-white text-3xl font-bold">Grid Smart</Text>
                    <Text className="text-emerald-300 text-lg">Gestión Inteligente de Energía</Text>
                </View>
            </View>

            <View className="absolute top-20 right-10 opacity-20">
                <View className="w-20 h-20 rounded-full border-2 border-emerald-400" />
            </View>
            <View className="absolute top-32 left-8 opacity-15">
                <View className="w-12 h-12 rounded-full bg-blue-400" />
            </View>
        </View>
    )
}