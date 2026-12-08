import React, { FC, memo, useEffect } from 'react';
import {
    Text,
    TouchableOpacity,
    Image,
    StyleSheet,
    ImageProps,
    ActivityIndicator,
    View,
} from 'react-native';

import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
} from 'react-native-reanimated';

import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';

import { colors } from '../constants/colors';
import { ms, nf } from '../constants/scale';
import { fonts } from '../../../src/utils/variables';

interface AnimatedButtonInterface {
    label?: string;
    containerStyle?: any;
    labelStyle?: any;
    image?: ImageProps;
    imageStyle?: any;
    loaderColor?: string;
    loading?: boolean;
    onPress?: () => void;
}

const BUTTON_RADIUS = ms(14);
const BORDER = 2;

const AnimatedButton: FC<AnimatedButtonInterface> = ({
    label,
    containerStyle,
    labelStyle,
    image,
    imageStyle,
    loaderColor = colors.white,
    loading = false,
    onPress,
}) => {
    const translate = useSharedValue(-260);

    useEffect(() => {
        translate.value = withRepeat(
            withTiming(260, {
                duration: 1800,
                easing: Easing.linear,
            }),
            -1,
            false,
        );
    }, [translate]);

    const shineStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translate.value },
            { rotate: '25deg' },
        ],
    }));

    return (
        <View style={[styles.wrapper, containerStyle]}>
            {/* Animated Shine Border */}
            <MaskedView
                style={StyleSheet.absoluteFill}
                maskElement={
                    <View style={styles.maskOuter}>
                        <View style={styles.maskInner} />
                    </View>
                }
            >
                <Animated.View style={[styles.shine, shineStyle]}>
                    <LinearGradient
                        colors={[
                            'transparent',
                            'rgba(255,255,255,0.2)',
                            '#FFFFFF',
                            'rgba(255,255,255,0.2)',
                            'transparent',
                        ]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.gradient}
                    />
                </Animated.View>
            </MaskedView>

            <TouchableOpacity
                style={styles.container}
                activeOpacity={0.9}
                onPress={onPress}
            >
                {!loading && image && (
                    <Image
                        source={image}
                        resizeMode="contain"
                        style={[styles.image, imageStyle]}
                    />
                )}

                {loading ? (
                    <ActivityIndicator
                        color={loaderColor}
                        size="small"
                    />
                ) : (
                    <Text
                        style={[
                            styles.label,
                            labelStyle,
                            image && styles.ml_10,
                        ]}
                    >
                        {label}
                    </Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

export default memo(AnimatedButton);

const styles = StyleSheet.create({
    wrapper: {
        borderRadius: BUTTON_RADIUS,
        overflow: 'hidden',
    },

    container: {
        flex: 1,
        backgroundColor: colors.black,
        borderRadius: BUTTON_RADIUS,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },

    maskOuter: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: BUTTON_RADIUS,
        padding: BORDER,
    },

    maskInner: {
        flex: 1,
        // backgroundColor: 'black',
        borderRadius: BUTTON_RADIUS - BORDER,
    },

    shine: {
        width: 140,
        height: '220%',
        position: 'absolute',
        left: -80,
        top: -30,
    },

    gradient: {
        flex: 1,
    },

    ml_10: {
        marginLeft: 10,
    },

    image: {
        width: ms(20),
        height: ms(20),
    },

    label: {
        color: colors.white,
        fontSize: nf(14),
        fontFamily: fonts.regular,
    },
});