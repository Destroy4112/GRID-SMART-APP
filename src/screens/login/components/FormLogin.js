import InputField from '@/components/form/InputField';
import InputPassField from '@/components/form/InputPassField';
import { Lock, Mail, Shield } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';

export default function FormLogin({ usuario, loading, handleChange, togglePass, showPass, handleLogin }) {
    return (
        <View className="flex-1 bg-white rounded-t-3xl -mt-6 px-6 pt-8">
            <View className="mb-8">
                <Text className="text-2xl font-bold text-gray-800 mb-2">Bienvenido</Text>
                <Text className="text-gray-600">Ingresa tus credenciales para acceder a tu cuenta</Text>
            </View>

            <InputField label="Correo electrónico" icon={Mail} returnKeyType="next" autoComplete="email"
                placeholder="tu@ejemplo.com" keyboardType="email-address" textContentType="emailAddress"
                value={usuario.correo} name="correo" onChangeText={handleChange} />

            <InputPassField label="Contraseña" icon={Lock} name="password" showPass={showPass}
                togglePass={togglePass} value={usuario.password} onChangeText={handleChange} />

            <TouchableOpacity className="self-end mb-8">
                <Text className="text-emerald-600 font-medium">¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>

            <TouchableOpacity
                activeOpacity={0.9}
                onPress={handleLogin}
                accessibilityLabel="Iniciar sesión"
                className="rounded-xl overflow-hidden mb-6 bg-emerald-500 py-4"
            >
                <View className="flex-row items-center justify-center">
                    <Shield size={20} color="white" strokeWidth={2} />
                    {loading ? <Text className="text-white text-lg font-semibold ml-2">Validando...</Text> :
                        <Text className="text-white text-lg font-semibold ml-2">Iniciar Sesión</Text>}
                </View>
            </TouchableOpacity>

            {/* <View className="flex-row justify-center items-center pb-8">
                <Text className="text-gray-600">¿No tienes cuenta? </Text>
                <TouchableOpacity>
                    <Text className="text-emerald-600 font-medium">Regístrate</Text>
                </TouchableOpacity>
            </View> */}

        </View>
    );
}