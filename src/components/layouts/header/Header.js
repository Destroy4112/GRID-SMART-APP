import { View, Text, Image } from 'react-native'
import React from 'react'
import { IMAGEN } from '@/assets/img/imagen'

export default function Header() {
    return (
        <View className="flex flex-row items-center justify-center">
            {/* <Image source={IMAGEN.ICONO} className="w-16 h-16" resizeMode='contain' /> */}
            <Text className="text-xl font-semibold">Grid Smart</Text>
        </View>
    )
}