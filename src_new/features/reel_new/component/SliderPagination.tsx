import { StyleSheet, View } from 'react-native'
import React, { memo } from 'react'
import Animated, { interpolate, useAnimatedStyle, Extrapolation, SharedValue } from 'react-native-reanimated';
import { colors } from '../../../shared/constants/colors';

interface SliderPaginationInterface {
    progress: SharedValue<number>;
    index: number;
}

const SliderPagination = ({
    progress,
    index,
}: SliderPaginationInterface) => {
    const animatedStyle = useAnimatedStyle(() => {
        const width = interpolate(
            progress.value,
            [index - 1, index, index + 1],
            [0, 0, 100],
            Extrapolation.CLAMP
        );

        return {
            width: `${width}%`,
        };
    });

    return (
        <View style={styles.track}>
            <Animated.View style={[styles.fill, animatedStyle]} />
        </View>
    )
}

export default memo(SliderPagination)

const styles = StyleSheet.create({
    track: {
        flex: 1,
        height: 3,
        borderRadius: 2,
        backgroundColor: colors.grey4,
        overflow: 'hidden',
        borderWidth: 0.3,
        borderColor: colors.grey1
    },
    fill: {
        height: '100%',
        backgroundColor: colors.white,
    },
})