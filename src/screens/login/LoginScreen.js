import { LinearGradient } from 'expo-linear-gradient';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView } from 'react-native';
import FormLogin from './components/FormLogin';
import HeaderLogin from './components/HeaderLogin';
import useLogin from './hook/useLogin';

export default function LoginScreen() {

    const { loading, usuario, showPass, handleChange, handleLogin, handleShowPass } = useLogin();

    return (
        <SafeAreaView className="flex-1 bg-slate-900">
            <LinearGradient colors={['#0b1b5e', '#0f172a']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={{ flex: 1 }}>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
                    <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }} bounces={false} keyboardShouldPersistTaps="handled">
                        <HeaderLogin />
                        <FormLogin usuario={usuario} showPass={showPass} togglePass={handleShowPass}
                            handleLogin={handleLogin} handleChange={handleChange} loading={loading} />
                    </ScrollView>
                </KeyboardAvoidingView>
            </LinearGradient>
        </SafeAreaView>
    );
}