
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FC, useRef } from 'react';
import { ImageZoom } from '@likashefqet/react-native-image-zoom';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler';
import { isIOS, SCREEN_WIDTH } from '../../../shared/constants/dimensions';
import { colors } from '../../../shared/constants/colors';
import { statusBarHeight } from '../../../shared/utils/statusBar';
import { nf } from '../../../shared/constants/scale';
import CacheImage from '../../../shared/component/CacheImage';

const ModalContentBase: FC<{
    data: any[];
    // activeIndex: number;
    onClose?: () => void;
    // onIndexChange: (index: number) => void;
}> = ({
    data,
    // activeIndex,
    onClose,
    // onIndexChange
}) => {

        const flatListRef = useRef<FlatList>(null);
        const [imageLoading, setImageLoading] = useState(false)
        const [currentIndex, setCurrentIndex] = useState(0);


        const _onLeft = useCallback(() => {
            if (currentIndex > 0) {
                setCurrentIndex(currentIndex - 1);
                flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
            }
        }, [currentIndex]);

        const _onRight = useCallback(() => {
            if (currentIndex < data.length - 1) {
                setCurrentIndex(currentIndex + 1);
                flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
            }
        }, [currentIndex, data.length]);

        const renderZoomItem = ({ item }: { item: any }) => (


            <View style={{ width: SCREEN_WIDTH, height: '100%' }}>
                {
                    imageLoading &&
                    <View style={styles.loader}>
                        <ActivityIndicator size={'small'} color={colors.white} />
                    </View>
                }
                <ImageZoom
                    uri={item?.uri}
                    doubleTapScale={3}
                    isSingleTapEnabled
                    isDoubleTapEnabled
                    style={{ width: SCREEN_WIDTH, height: '100%' }}
                    resizeMode="contain"
                    onLoadStart={() => setImageLoading(true)}
                    onLoadEnd={() => setImageLoading(false)}
                />

                {/* <View style={styles.pagination}>
                <TouchableOpacity
                    style={{ padding: 10 }}
                    disabled={activeIndex === 0}
                    onPress={_onLeft}
                >
                    <CustomImage
                        source={icons.left2}
                        imageStyle={{ width: 24, height: 24 }}
                        tintColor={activeIndex === 0 ? colors.grey9 : colors.black}
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    style={{ padding: 10 }}
                    disabled={activeIndex === data.length - 1}
                    onPress={_onRight}
                >
                    <CustomImage
                        source={icons.right}
                        imageStyle={{ width: 24, height: 24 }}
                        tintColor={activeIndex === data.length - 1 ? colors.grey9 : colors.black}
                    />
                </TouchableOpacity>
            </View> */}
            </View>
        );

        const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
            setCurrentIndex(index);
        };

        const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
            if (viewableItems.length > 0) {
                setCurrentIndex(viewableItems[0].index ?? 0);
            }
        }).current;

        const viewabilityConfig = useRef({
            itemVisiblePercentThreshold: 50,
        }).current;


        return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.cancelIconBtn} onPress={onClose}>
                        <Text style={{ fontSize: nf(14), color: colors.white }}>⛌</Text>
                        {/* <Image source={icons.arrowleft} resizeMode="contain" style={{ width: 15, height: 15 }} /> */}
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={data}
                    ref={flatListRef}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_, index) => `zoom-${index}`}
                    renderItem={renderZoomItem}
                    onMomentumScrollEnd={handleScroll}
                    initialScrollIndex={currentIndex}
                    viewabilityConfig={viewabilityConfig}
                    onViewableItemsChanged={onViewableItemsChanged}
                    maxToRenderPerBatch={1}
                    windowSize={1}
                    getItemLayout={(_, index) => ({
                        length: SCREEN_WIDTH,
                        offset: SCREEN_WIDTH * index,
                        index,
                    })}
                />
                <View style={styles.pagination}>
                    <TouchableOpacity
                        style={styles.indicator}
                        disabled={currentIndex === 0}
                        onPress={_onLeft}
                    >
                        <Text style={{ color: colors.white }}>◀</Text>
                        {/* <Image
                            source={icons.arrowleft}
                            style={{ width: 20, height: 20 }}
                            tintColor={currentIndex === 0 ? colors.grey11 : colors.black}
                        /> */}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.indicator}
                        disabled={currentIndex === data.length - 1}
                        onPress={_onRight}
                    >
                        <Text style={{ color: colors.white }}>▶</Text>
                        {/* <Image
                            source={icons.arrowleft}
                            style={{ width: 20, height: 20, transform: [{ rotate: '180deg' }] }}
                            tintColor={currentIndex === data.length - 1 ? colors.grey11 : colors.black}
                        /> */}
                    </TouchableOpacity>
                </View>
                <View style={styles.footer}>
                    <ScrollView horizontal contentContainerStyle={{ paddingHorizontal: 5 }}>
                        {data.map((item, index) => (
                            <TouchableOpacity
                                key={`thumb-${index}`}
                                style={[
                                    styles.imagecontainer,
                                    {
                                        borderWidth: currentIndex === index ? 1.5 : 0,
                                        borderColor: colors.black,
                                    }
                                ]}
                                onPress={() => {
                                    flatListRef.current?.scrollToIndex({ index, animated: true });
                                    setCurrentIndex(index);
                                }}
                            >
                                <CacheImage
                                    uri={item.uri}
                                    style={{
                                        width: '100%',
                                        height: '100%'
                                    }}
                                    resizeMode="cover"
                                />
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </View>
        );
    };

export const ImageModalContentBase = gestureHandlerRootHOC(ModalContentBase);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    header: {
        height: isIOS ? undefined : 60,
        paddingHorizontal: 15,
        justifyContent: 'center',
        paddingTop: isIOS ? statusBarHeight() : 0,
        alignItems: 'flex-end'
    },
    cancelIconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentBlack,
    },
    footer: {
        paddingVertical: isIOS ? 35 : 15,
        backgroundColor: colors.white,
    },
    pagination: {
        width: '100%',
        paddingHorizontal: 15,
        position: 'absolute',
        flexDirection: 'row',
        top: '50%',
        justifyContent: 'space-between',
    },
    indicator: {
        backgroundColor: colors.transparentBlack,
        width: 40,
        height: 40,
        borderRadius: 40 / 2,
        justifyContent: 'center',
        alignItems: 'center'
    },
    imagecontainer: {
        width: 73,
        height: 73,
        borderRadius: 8,
        marginHorizontal: 5,
        overflow: 'hidden'
    },
    loader: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentBlack
    }
})