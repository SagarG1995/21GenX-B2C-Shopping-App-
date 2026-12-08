import { StyleSheet } from 'react-native'
import React from 'react'
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { colors } from '../../../shared/constants/colors';

const SliderPagination = ({
    progress,
    index
}: any) => {
    const animatedStyle = useAnimatedStyle(() => {
        const scale = interpolate(
            progress.value,
            [index - 1, index, index + 1],
            [1, 1.8, 1],
            'clamp'
        );

        const opacity = interpolate(
            progress.value,
            [index - 1, index, index + 1],
            [0.4, 1, 0.4],
            'clamp'
        );

        return {
            transform: [{ scale }],
            opacity,
        };
    });

    return <Animated.View style={[styles.dot, animatedStyle]} />
}

export default SliderPagination

const styles = StyleSheet.create({
    dot: {
        backgroundColor: colors.black,
        width: 5,
        height: 5,
        borderRadius: 10,
    },
    activeDot: {
        width: 10,
        backgroundColor: colors.black,
    },
})