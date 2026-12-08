/* eslint-disable react-hooks/exhaustive-deps */

import { View, StyleSheet, TouchableOpacity, Linking, StyleProp, ViewStyle } from 'react-native';
import React, {
    FC,
    memo,
    useCallback,
    useRef,
    useState,
} from 'react';

// import FastImage from '@d11/react-native-fast-image';
import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue } from 'react-native-reanimated';
import Video from 'react-native-video';

import { colors } from '../../../shared/constants/colors';
import { SCREEN_WIDTH, WINDOW_WIDTH } from '../../../shared/constants/dimensions';
import SliderPagination from './SliderPagination';
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio';
import { useAppSelector } from '../../../redux/store';
import CacheImage from '../../../shared/component/CacheImage';

interface SliderInterface {
    containerStyle?: StyleProp<ViewStyle>
    height?: number;
    resizeMode?: 'cover' | 'contain' | 'stretch';
    onPress?: (item: any) => void;
}

const Slider: FC<SliderInterface> = ({
    containerStyle,
    height,
    resizeMode = 'contain',
}) => {
    const progress = useSharedValue(0);
    const { banners } = useAppSelector(s => s?.home)
    const data = banners
    const carouselRef = useRef<any>(null);
    const videoRefs = useRef<Record<number, any>>({});
    const previousIndex = useRef(0);

    const [paginationIndex, setPaginationIndex] = useState(0);
    const [viewWidth, setViewWidth] = useState(10);

    const handleLayout = useCallback((e: any) => {
        setViewWidth(e.nativeEvent.layout.width);
    }, []);

    const getImageUri = (item: any) =>
        item?.uri ??
        item?.app_banner ??
        item?.img_url ??
        item?.brand_banner ??
        item?.image ??
        item?.mob_image_url;

    // ---------- same logic as first component ----------
    const imageUri =
        data?.[0]?.type === 'image'
            ? getImageUri(data?.[0])
            : null;

    const aspectRatio =
        useImageAspectRatio(imageUri) || 1;

    const isTooTall = aspectRatio > 1.2;
    const adjustedRatio = isTooTall ? 9 / 16 : aspectRatio;

    const actualWidth = viewWidth || SCREEN_WIDTH;

    const actualHeight =
        height ??
        Math.min(actualWidth * adjustedRatio, 300);

    const isReady =
        actualWidth > 10 &&
        actualHeight > 10;

    // ---------------------------------------------------

    const onPress = useCallback((d?: any) => {
        if (d?.redirect_to || d?.brand_id)
            try {
                const link = d?.redirect_to || d?.brand_id
                Linking.openURL('projectgenx21://' + link)
            } catch (error) {
                console.log(error);

            }
    }, [])

    const renderItem = useCallback(
        ({ item, index }: any) => {
            const isVideo = item?.type === 'video';

            if (isVideo) {
                return (
                    <View
                        style={[
                            styles.card,
                            styles.videoContainer,
                        ]}
                    >
                        <Video
                            ref={(ref) => {
                                if (ref) {
                                    videoRefs.current[index] = ref;
                                }
                            }}
                            source={{
                                uri:
                                    item?.uri ||
                                    'https://www.w3schools.com/html/mov_bbb.mp4',
                            }}
                            style={styles.media}
                            resizeMode="contain"
                            controls
                            muted
                            paused={
                                paginationIndex !== index
                            }
                            playInBackground={false}
                            playWhenInactive={false}
                            ignoreSilentSwitch="ignore"
                        />
                    </View>
                );
            }

            return (
                <TouchableOpacity
                    style={styles.card}
                    activeOpacity={0.9}
                    onPress={() => onPress?.(item)}
                >
                    <CacheImage
                        uri={getImageUri(item)}
                        style={styles.media}
                        resizeMode={resizeMode}
                        showSkeleton
                    />
                    {/* <FastImage
                        source={{
                            uri: getImageUri(item),
                        }}
                        style={styles.media}
                        resizeMode={resizeMode}
                    /> */}
                </TouchableOpacity>
            );
        },
        [paginationIndex, resizeMode, onPress]
    );

    const handleSnap = useCallback(
        (index: number) => {
            videoRefs.current[
                previousIndex.current
            ]?.seek(0);
            previousIndex.current = index;
            setPaginationIndex(index);
        },
        []
    );

    const handleProgress = useCallback(
        (_: number, absoluteProgress: number) => {
            progress.value = absoluteProgress;
        },
        []
    );

    if (!data?.length) {
        return null;
    }

    return (
        <View
            style={[styles.container, containerStyle]}
            onLayout={handleLayout}
        >
            {isReady && (
                <Carousel
                    ref={carouselRef}
                    width={(actualWidth - 15)}
                    height={actualHeight}
                    data={data}
                    renderItem={renderItem}
                    pagingEnabled
                    snapEnabled
                    mode="parallax"
                    autoPlay
                    scrollAnimationDuration={2500}
                    onProgressChange={
                        handleProgress
                    }
                    onSnapToItem={handleSnap}
                    modeConfig={{
                        parallaxAdjacentItemScale:
                            0.5,
                        parallaxScrollingScale:
                            0.95,
                        parallaxScrollingOffset:
                            10,
                    }}
                    onConfigurePanGesture={(
                        gesture
                    ) => {
                        gesture
                            .activeOffsetX([-10, 10])
                            .failOffsetY([-125, 125]);
                    }}
                    containerStyle={{
                        padding: 0,
                        margin: 0,
                    }}
                />
            )}

            {data.length > 1 && (
                <View
                    style={
                        styles.pagination
                    }
                >
                    {data.map(
                        (_, index) => (
                            <SliderPagination
                                key={index}
                                progress={
                                    progress
                                }
                                index={
                                    index
                                }
                            />
                        )
                    )}
                </View>
            )}
        </View>
    );
};

export default memo(Slider);

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        height: (WINDOW_WIDTH - 15) * 0.7,
    },
    card: {
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        borderRadius: 12,
        backgroundColor:
            colors.bgcolor,
    },

    videoContainer: {
        backgroundColor:
            colors.black,
    },

    media: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },

    pagination: {
        position: 'absolute',
        bottom: 20,
        alignSelf: 'center',

        flexDirection: 'row',
        gap: 5,
    },
});