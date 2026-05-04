import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { Eye, EyeOff } from 'lucide-react-native'

export default function InputPassField({ label, name, icon: Icon, value, onChangeText, showPass, togglePass }) {

    return (
        <View className="mb-6">
            {label && (
                <Text className="text-gray-700 font-medium mb-2">{label}</Text>
            )}
            <View className="relative">
                {Icon && (
                    <View className="absolute left-4 top-5 z-10">
                        <Icon size={20} color="#6b7280" />
                    </View>
                )}
                <TextInput
                    className="bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-12 py-4 text-gray-800 text-base"
                    placeholder="••••••••"
                    placeholderTextColor="#9ca3af"
                    autoComplete="password"
                    secureTextEntry={!showPass}
                    value={value}
                    onChangeText={(e) => { onChangeText(name, e) }}
                    textContentType="password"
                    accessibilityLabel="Campo de contraseña"
                    returnKeyType="done"
                />
                <TouchableOpacity
                    className="absolute right-4 top-3.5"
                    onPress={togglePass}
                    accessibilityLabel={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                    {!showPass ? (
                        <Eye size={20} color="#6b7280" />
                    ) : (
                        <EyeOff size={20} color="#6b7280" />
                    )}
                </TouchableOpacity>
            </View>
        </View>
    )
}
