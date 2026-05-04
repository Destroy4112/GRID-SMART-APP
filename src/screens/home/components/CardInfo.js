import { View, Text } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import { Zap } from 'lucide-react-native'

export default function CardInfo({ count }) {
    return (
        <View className="mx-5">
            <LinearGradient colors={['#1e293b', '#334155', '#475569']} className="p-8 shadow-2xl" style={{ borderRadius: 24 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <View style={{ position: 'absolute', top: -10, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(59, 130, 246, 0.1)', }} />
                <View style={{ position: 'absolute', bottom: -5, left: 30, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(34, 197, 94, 0.1)', }} />

                <View className="items-center relative">
                    <LinearGradient colors={['#3b82f6', '#22c55e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} className="w-12 h-12 justify-center items-center mb-4 shadow-lg shadow-blue-500/30" style={{ borderRadius: 12 }}>
                        <Zap size={24} color="white" strokeWidth={2.5} />
                    </LinearGradient>

                    <Text className="text-3xl font-bold text-white text-center mb-2 -tracking-tight">
                        Panel Energético
                    </Text>

                    <Text className="text-sm text-white/70 text-center mb-5 font-medium">
                        Monitoreo en tiempo real
                    </Text>

                    <View className="bg-white/15 rounded-2xl px-5 py-2 border border-white/20">
                        <View className="flex-row items-center">
                            <View className="bg-green-500 w-2 h-2 rounded-full mr-2.5 shadow-md shadow-green-500/40" />
                            <Text className="text-white text-base font-semibold">
                                {count || 0} Dispositivos
                            </Text>
                            <View className="bg-blue-500 w-2 h-2 rounded-full ml-2.5 shadow-md shadow-blue-500/40" />
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </View>
    )
}