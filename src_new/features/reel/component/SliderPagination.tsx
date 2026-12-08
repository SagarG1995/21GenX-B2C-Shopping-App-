import { StyleSheet } from 'react-native'
import React, { memo } from 'react'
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
            borderWidth: 0.5,
            borderColor: colors.white,
        };
    });

    return <Animated.View style={[styles.dot, animatedStyle]} />
}

export default memo(SliderPagination)

const styles = StyleSheet.create({
    dot: {
        backgroundColor: colors.black,
        width: 5,
        height: 5,
        borderRadius: 10,
        overflow: 'hidden'
    },
    activeDot: {
        width: 10,
        height: 10,
        backgroundColor: colors.yellow1,
    },
})