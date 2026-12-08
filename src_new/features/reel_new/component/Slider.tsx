import { View, StyleSheet, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import React, {
    FC,
    memo,
    useCallback,
    useRef,
    useState,
} from 'react';

import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue } from 'react-native-reanimated';
import Video from 'react-native-video';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../../../shared/constants/colors';
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../../shared/constants/dimensions';
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio';
import { useNavigation } from '@react-navigation/native';
import SliderPagination from './SliderPagination';
import CacheImage from '../../../shared/component/CacheImage';

interface SliderInterface {
    data?: Array<any>;
    containerStyle?: StyleProp<ViewStyle>;
    height?: number;
    resizeMode?: 'cover' | 'contain' | 'stretch';
    onPress?: (item: any) => void;
    onActiveIndexChange?: (index: number) => void;
    fullScreen?: boolean;
}

const Slider: FC<SliderInterface> = ({
    data = [],
    containerStyle,
    height,
    resizeMode,
    onActiveIndexChange,
    fullScreen = true,
    // onPress,
}) => {
    const progress = useSharedValue(0);
    const navigation = useNavigation();
    const carouselRef = useRef<any>(null);
    const videoRefs = useRef<Record<number, any>>({});
    const previousIndex = useRef(0);
    const insets = useSafeAreaInsets();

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

    // ---------- sizing ----------
    const imageUri = data?.[0]?.type === 'image' ? getImageUri(data?.[0]) : null;
    const aspectRatio = useImageAspectRatio(imageUri) || 16 / 9;
    const isTooTall = aspectRatio > 1.2;
    const adjustedRatio = isTooTall ? 9 / 16 : aspectRatio;

    const actualWidth = fullScreen ? SCREEN_WIDTH : viewWidth || SCREEN_WIDTH;

    const actualHeight = fullScreen
        ? SCREEN_HEIGHT
        : height ?? Math.min(actualWidth * adjustedRatio, 300);

    // full screen defaults to 'cover' so images/video fill the screen like WhatsApp stories
    const effectiveResizeMode = resizeMode ?? (fullScreen ? 'cover' : 'contain');

    const isReady = actualWidth > 10 && actualHeight > 10;
    // -----------------------------

    const onPress = useCallback(
        (d?: any) => {
            navigation.navigate('productdetails', {
                product_id: d?.product_id ?? d?._id ?? d?.id,
            });
        },
        [navigation]
    );

    const renderItem = useCallback(
        ({ item, index }: any) => {
            const isVideo = item?.type === 'video';

            if (isVideo) {
                return (
                    <View style={[styles.card, styles.videoContainer]}>
                        <Video
                            ref={(ref) => {
                                if (ref) {
                                    videoRefs.current[index] = ref;
                                }
                            }}
                            source={{
                                uri: item?.uri || 'https://www.w3schools.com/html/mov_bbb.mp4',
                            }}
                            style={styles.media}
                            resizeMode={fullScreen ? 'cover' : 'contain'}
                            controls={!fullScreen}
                            muted
                            paused={paginationIndex !== index}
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
                        style={[styles.media]}
                        resizeMode={effectiveResizeMode}
                    />
                </TouchableOpacity>
            );
        },
        [paginationIndex, effectiveResizeMode, onPress, fullScreen]
    );

    const handleSnap = useCallback(
        (index: number) => {
            videoRefs.current[previousIndex.current]?.seek(0);
            previousIndex.current = index;
            setPaginationIndex(index);
            onActiveIndexChange?.(index);
        },
        [onActiveIndexChange]
    );

    const handleProgress = useCallback(
        (_: number, absoluteProgress: number) => {
            progress.value = absoluteProgress;
        },
        [progress]
    );

    if (!data?.length) {
        return null;
    }

    return (
        <View
            style={[
                styles.container,
                fullScreen && styles.fullScreenContainer,
                containerStyle,
            ]}
            onLayout={handleLayout}
        >
            {isReady && (
                <Carousel
                    ref={carouselRef}
                    width={actualWidth}
                    height={actualHeight}
                    data={data}
                    renderItem={renderItem}
                    pagingEnabled
                    snapEnabled
                    // autoPlay
                    mode="parallax"
                    scrollAnimationDuration={1000}
                    onProgressChange={handleProgress}
                    onSnapToItem={handleSnap}
                    modeConfig={{
                        parallaxAdjacentItemScale: fullScreen ? 1 : 0.5,
                        parallaxScrollingScale: fullScreen ? 1 : 0.95,
                        parallaxScrollingOffset: fullScreen ? 0 : 10,
                    }}
                    onConfigurePanGesture={(gesture) => {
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
                    style={[
                        styles.paginationTop,
                        { top: (fullScreen ? insets.top : 0) + 45 },
                    ]}
                    pointerEvents="none"
                >
                    {data.map((_, index) => (
                        <SliderPagination key={index} progress={progress} index={index} />
                    ))}
                </View>
            )}
        </View>
    );
};

export default memo(Slider);

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    fullScreenContainer: {
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT,
        backgroundColor: colors.black,
    },
    card: {
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: colors.bgcolor,
    },

    videoContainer: {
        backgroundColor: colors.black,
    },

    media: {
        width: '100%',
        height: '100%',
    },

    // WhatsApp-style segmented bar row, pinned to the top
    paginationTop: {
        position: 'absolute',
        top: 8,
        flexDirection: 'row',
        gap: 4,
    },
});