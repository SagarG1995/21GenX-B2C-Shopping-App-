import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, AppState } from 'react-native';
import Swiper from 'react-native-swiper';
import { useNavigation } from '@react-navigation/native';

import CacheImage from '../../../shared/component/CacheImage';
import RootHeader from '../../../shared/component/RootHeader';

import { onboardingData } from '../onboardingApi';
import { colors } from '../../../shared/constants/colors';
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions';
import { fonts } from '../../../shared/constants/fonts';
import { icons } from '../../../shared/constants/icons';
import { nf } from '../../../shared/constants/scale';
import OnboardingSkeleton from '../../../shared/skeleton/OnboardingSkeleton';

const Onboarding = () => {
    const navigation = useNavigation<any>();
    const appState = React.useRef(AppState.currentState);

    const [activeIndex, setActiveIndex] = useState(0);
    const [slides, setSlides] = useState<any[]>([]);
    const [loading, setLoading] = useState(false)

    const fetchOnboardingData = useCallback(async () => {
        try {
            setLoading(true)
            const data = (await onboardingData())?.data?.data ?? [];
            // console.log('onboardingData ', data);

            if (data.length) setSlides(data);
        } catch (error) {
            console.log('Onboarding Error:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', async nextAppState => {
            if (
                appState.current.match(/inactive|background/) &&
                nextAppState === 'active'
            ) {
                fetchOnboardingData()
            }
            appState.current = nextAppState;
        });
        return () => {
            subscription.remove();
        };
    }, [fetchOnboardingData]);

    useEffect(() => {
        fetchOnboardingData()
    }, [fetchOnboardingData])

    const onSkip = useCallback(() => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'home' }],
        });
    }, [navigation]);

    const onPrevious = useCallback(() => {
        if (activeIndex > 0) setActiveIndex(prev => prev - 1);
    }, [activeIndex]);

    const onNext = useCallback(() => {
        activeIndex < slides.length - 1
            ? setActiveIndex(prev => prev + 1)
            : onSkip();
    }, [activeIndex, slides.length, onSkip]);

    return (
        <View style={styles.container}>
            <RootHeader>
                <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </RootHeader>
            {
                loading ?
                    <OnboardingSkeleton />
                    :
                    <>
                        <View style={styles.swiperContainer}>
                            <Swiper
                                loop={false}
                                index={activeIndex}
                                onMomentumScrollEnd={(e, _state) => {
                                    const index = Math.round(
                                        e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
                                    );
                                    setActiveIndex(index);
                                }}
                                containerStyle={styles.swiper}
                                paginationStyle={styles.hiddenPagination}
                                dot={<View style={styles.dot} />}
                                activeDot={<View style={styles.activeDot} />}>
                                {slides.map((item, index) => (
                                    <View key={index}>
                                        <CacheImage uri={item.image} style={styles.image} resizeMode="contain" />
                                    </View>
                                ))}
                            </Swiper>
                        </View>

                        <View style={styles.content}>
                            <Text style={styles.heading}>{slides[activeIndex]?.heading}</Text>
                            <Text style={styles.description}>{slides[activeIndex]?.description}</Text>
                        </View>

                        <View style={styles.footer}>
                            {
                                // activeIndex > 0 &&
                                <TouchableOpacity
                                    style={styles.arrowContainer}
                                    onPress={onPrevious}
                                    disabled={activeIndex === 0}>
                                    <Image source={icons.arrowleft} style={styles.arrow} resizeMode="contain" tintColor={colors.grey6} />
                                </TouchableOpacity>
                            }
                            <View style={[styles.row]}>
                                {slides?.map((itm, idx) => (
                                    <View
                                        style={[styles.dot, idx === activeIndex && styles.activeDot]}
                                        key={idx + 'd'}
                                    />
                                ))}
                            </View>
                            <TouchableOpacity style={styles.arrowContainer} onPress={onNext}>
                                <Image source={icons.arrowleft} style={styles.nextArrow} resizeMode="contain" tintColor={colors.grey6} />
                            </TouchableOpacity>
                        </View>
                    </>
            }
        </View>
    );
};

export default Onboarding;

const styles = StyleSheet.create({
    container: { flex: 1 },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    swiperContainer: { height: '65%' },
    swiper: { borderRadius: 12, overflow: 'hidden' },
    image: { width: SCREEN_WIDTH, height: '100%' },
    hiddenPagination: { display: 'none' },
    content: { paddingHorizontal: 15, },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 24,
        color: colors.black,
        textAlign: 'center',
    },
    description: {
        marginTop: 15,
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
        textAlign: 'center',
        lineHeight: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        paddingHorizontal: 15
    },
    arrowContainer: {
        width: 50,
        height: 50,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentBlack3
    },
    arrow: {
        width: 30,
        height: 30,
        tintColor: colors.grey6
    },
    nextArrow: {
        width: 30,
        height: 30,
        tintColor: colors.grey6,
        transform: [{ rotate: '180deg' }],
    },
    skipButton: {
        alignSelf: 'flex-end',
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
    skipText: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.black,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 3,
        backgroundColor: colors.grey26,
    },
    activeDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 3,
        backgroundColor: colors.black,
    },
});