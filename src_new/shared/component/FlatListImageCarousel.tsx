/* eslint-disable react-hooks/exhaustive-deps */
import React, { FC, memo, useCallback, useMemo, useRef, useState } from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { ResizeMode } from '@d11/react-native-fast-image'
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel'
import { useSharedValue } from 'react-native-reanimated'
import Video from 'react-native-video'
import { useImageAspectRatio } from '../hooks/useImageAspectRatio'
import { colors } from '../constants/colors'
import CacheImage from './CacheImage'

interface FlatListImageCarouselInterface {
    data?: Array<any>,
    mode?: 'horizontal-stack' | 'parallax' | 'vertical-stack',
    bannerHeight?: number,
    bannerWidth?: number,
    resizeMode?: ResizeMode,
    autoPlay?: boolean,
    containerStyle?: any,
    onPress?: (data: any) => void,
    onActiveIndexChange?: (index: number) => void
}

const FlatListImageCarousel: FC<FlatListImageCarouselInterface> = ({
    data = [],
    mode = 'parallax',
    bannerHeight,
    bannerWidth,
    resizeMode = 'contain',
    autoPlay = false,
    containerStyle,
    onPress,
    onActiveIndexChange
}) => {

    const progress = useSharedValue<number>(0);
    const carouselRef = useRef<ICarouselInstance>(null);
    const videoRefs = useRef<Record<number, any>>({});

    const [viewSize, setViewSize] = useState({ width: 10, height: 10 });
    const [activeIndex, setActiveIndex] = useState(0);

    const imageUri =
        data?.[0]?.uri
        || data?.[0]?.app_banner
        || data?.[0]?.img_url
        || data?.[0]?.brand_banner
        || data?.[0]?.image
        || data?.[0]?.mob_image_url

    const aspectRatio = useImageAspectRatio(imageUri) || 1;

    // 📏 Handle layout once
    const handleLayout = useCallback((event: any) => {
        const { width, height } = event.nativeEvent.layout;
        setViewSize({ width, height });
    }, []);


    // 📐 Memoized size calculation
    const { actualWidth, actualHeight } = useMemo(() => {
        const adjustedRatio = aspectRatio > 1.2 ? 9 / 16 : aspectRatio;

        const width = bannerWidth ?? viewSize.width;
        const height = bannerHeight ?? Math.min(width * adjustedRatio, 300);

        return { actualWidth: width, actualHeight: height };
    }, [data, viewSize, bannerHeight, bannerWidth, aspectRatio]);

    const isReady = actualWidth > 10 && actualHeight > 10;

    // 🎯 Optimized render item
    const renderItem = useCallback(({ item, index }: any) => {

        const uri =
            item?.uri ??
            item?.app_banner ??
            item?.img_url ??
            item?.brand_banner ??
            item?.image ??
            item?.mob_image_url;

        // 🎥 Video item
        if (item?.type === 'video') {
            return (
                <View style={[styles.card, styles.videoCard]}>
                    <Video
                        ref={(ref) => {
                            if (ref) { videoRefs.current[index] = ref; }
                        }}
                        source={{ uri }}
                        style={styles.image}
                        resizeMode="contain"
                        muted
                        paused={activeIndex !== index}
                        playInBackground={false}
                        playWhenInactive={false}
                        ignoreSilentSwitch="ignore"
                    />
                </View>
            );
        }

        // 🖼 Image item
        return (
            <TouchableOpacity style={styles.card} onPress={() => onPress?.(item)} activeOpacity={0.8}>
                <CacheImage
                    uri={uri}
                    style={[styles.image, { aspectRatio }]}
                    resizeMode={resizeMode}
                />
            </TouchableOpacity>
        );

    }, [resizeMode, activeIndex, aspectRatio]);

    // 🔁 Handle slide change efficiently
    const handleSnap = useCallback((index: number) => {
        const prevIndex = activeIndex;

        setActiveIndex(index);

        // reset ONLY previous video
        if (videoRefs.current[prevIndex]) {
            videoRefs.current[prevIndex].seek(0);
        }

        onActiveIndexChange?.(index);
    }, [activeIndex]);

    return (
        <View onLayout={handleLayout} style={[styles.container, containerStyle]}>
            {isReady && (
                <Carousel
                    ref={carouselRef}
                    autoPlay={autoPlay}
                    width={actualWidth}
                    height={actualHeight}
                    data={data}
                    renderItem={renderItem}
                    onProgressChange={progress}
                    pagingEnabled
                    snapEnabled
                    mode={mode as 'horizontal-stack' | 'vertical-stack'}
                    // modeConfig={{
                    //     parallaxScrollingScale: 0.9,
                    //     parallaxScrollingOffset: 50,
                    // }}
                    scrollAnimationDuration={2000}
                    onSnapToItem={handleSnap}
                    onConfigurePanGesture={(gesture) => {
                        gesture
                            .activeOffsetX([-10, 10])   // require strong horizontal movement
                            .failOffsetY([-10, 10]);      // fail if vertical movement detected
                    }}
                />
            )}

        </View>
    )
}

export default memo(FlatListImageCarousel)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'pink'
    },

    card: {
        // width: '100%',
        height: '100%',
        borderRadius: 12,
        backgroundColor: colors.bgcolor,
        overflow: 'hidden',
    },

    videoCard: {
        backgroundColor: colors.black,
    },

    image: {
        width: '100%',
        // height: '100%',
    },
});
