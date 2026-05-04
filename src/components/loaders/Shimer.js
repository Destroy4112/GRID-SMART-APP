import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Shimmer({ style, children, highlightWidth = 140, duration = 1200, ...rest }) {
    const translateX = useRef(new Animated.Value(-highlightWidth)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.timing(translateX, { toValue: 600, duration, useNativeDriver: true, })
        );
        loop.start();
        return () => loop.stop();
    }, [translateX, duration, highlightWidth]);

    return (
        <View {...rest} style={[styles.container, style]}>
            {children}
            <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { transform: [{ translateX }] }]}>
                <LinearGradient
                    colors={['transparent', 'rgba(255,255,255,0.55)', 'transparent']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={{ width: highlightWidth, height: '100%' }}
                />
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { overflow: 'hidden' },
});
