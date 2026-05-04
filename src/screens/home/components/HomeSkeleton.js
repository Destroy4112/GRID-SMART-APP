import Shimmer from '@/components/loaders/Shimer';
import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';

export default function HomeSkeleton({ cards = 4 }) {
    return (
        <LinearGradient colors={['#f1f5f9', '#e2e8f0']} className="flex-1">
            <View className="mx-5 mt-3">
                <Shimmer className="rounded-3xl">
                    <View className="bg-slate-200/40 rounded-3xl p-8 border border-white/30">
                        <View className="w-12 h-12 rounded-xl bg-slate-200/70 mb-4" />
                        <View className="h-6 w-8/12 bg-slate-200 rounded-md mb-2" />
                        <View className="h-4 w-6/12 bg-slate-200/90 rounded-md mb-5" />
                        <View className="h-9 w-40 bg-slate-200/80 rounded-2xl" />
                    </View>
                </Shimmer>
            </View>

            <View className="flex-1 px-4 py-6">
                {Array.from({ length: cards }).map((_, i) => (
                    <Shimmer key={i} className="mb-3 rounded-2xl">
                        <View className="bg-white/90 border border-slate-200 rounded-2xl p-4">
                            <View className="flex-row items-center justify-between">
                                <View className="flex-row items-center flex-1 mr-4">
                                    <View className="w-12 h-12 rounded-xl bg-slate-200/90" />
                                    <View className="flex-1 ml-4">
                                        <View className="h-5 w-7/12 bg-slate-200 rounded-md mb-2" />
                                        <View className="flex-row items-center justify-between">
                                            <View className="h-3.5 w-4/12 bg-slate-200 rounded-md" />
                                            <View className="h-5 w-16 bg-slate-200 rounded-full ml-2" />
                                        </View>
                                    </View>
                                </View>
                                <View className="w-5 h-5 bg-slate-200 rounded-md" />
                            </View>
                        </View>
                    </Shimmer>
                ))}
            </View>
        </LinearGradient>
    );
}