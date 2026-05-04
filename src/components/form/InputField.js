import { View, Text, TextInput } from 'react-native'
import React from 'react'

export default function InputField({
    label,
    name,
    icon: Icon,          
    value,
    placeholder,
    onChangeText,
    keyboardType = "default",
    textContentType,
    autoCapitalize = "none",
    autoComplete = "off",
    returnKeyType = "done",
}) {
    return (
        <View className="mb-4">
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
                    className={`bg-gray-50 border border-gray-200 rounded-xl ${Icon ? "pl-12" : "pl-4"} pr-4 py-4 text-gray-800 text-base`}
                    placeholder={placeholder}
                    placeholderTextColor="#9ca3af"
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoComplete={autoComplete}
                    textContentType={textContentType}
                    returnKeyType={returnKeyType}
                    value={value}
                    onChangeText={(e) => onChangeText(name, e)}
                />
            </View>
        </View>
    )
}
