import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { useSharedValue, withRepeat, withTiming, withDelay, useAnimatedStyle } from 'react-native-reanimated';
import { FESTIVAL_THEMES, FestivalType } from '../../../shared/constants/festivalThemes';
import LottieView from 'lottie-react-native';
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions';

const SparkleDot = ({ delay, top, left }: any) => {
    const opacity = useSharedValue(0);
    useEffect(() => {
        opacity.value = withDelay(delay, withRepeat(withTiming(1, { duration: 1000 + Math.random() * 500 }), -1, true));
    }, [delay, opacity]);
    const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
    return <Animated.View style={[styles.dot, { top, left }, style]} />;
};

export const FestiveBackground = ({ type = 'normal', children }: { type: FestivalType, children: React.ReactNode }) => {
    const theme = FESTIVAL_THEMES[type] || FESTIVAL_THEMES.normal;

    return (
        <LinearGradient colors={theme.gradient as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.container}>
            {theme.lottie && (
                <View style={styles.lottieWrap} pointerEvents="none">
                    <LottieView
                        source={theme.lottie}
                        autoPlay
                        loop
                        style={styles.lottie}
                        renderMode="AUTOMATIC"
                    />
                    {/* Myntra effect er jonno 2nd layer halka offset e */}
                    <LottieView
                        source={theme.lottie}
                        autoPlay
                        loop
                        style={[styles.lottie, { left: 120, top: 40, opacity: 0.8 }]}
                    />
                </View>
            )}
            {/* {theme.sparkle && [...Array(theme.sparkleCount)].map((_, i) => (
                <SparkleDot key={i} delay={i * 120} top={20 + Math.random() * 250} left={Math.random() * 360} />
            ))} */}
            <View style={styles.content}>{children}</View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { paddingBottom: 25, borderBottomLeftRadius: 18, borderBottomRightRadius: 18, overflow: 'hidden' },
    content: { zIndex: 2 },
    dot: { position: 'absolute', width: 5, height: 5, borderRadius: 3, backgroundColor: 'white' },
    lottieWrap: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
    },
    lottie: {
        width: SCREEN_WIDTH,
        height: '100%',
        position: 'absolute',
        backgroundColor: 'red'
    },
});