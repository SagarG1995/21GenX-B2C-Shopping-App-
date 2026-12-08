import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { getAllReels } from '../reelApi'
import { useRoute } from '@react-navigation/native'
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions'
import ProductReelsCard from '../component/ProductReelsCard'
import ReelsSkeleton from '../../../shared/skeleton/ReelsSkeleton'

const Reels = () => {
    const route = useRoute<any>()
    const param = route?.params
    const product = param?.product || null
    const isFetchingRef = useRef(false)
    const onEndReachedCalledDuringMomentum = useRef<boolean>(true);

    const [loader, setLoader] = useState(true)
    const [reels, setReels] = useState<Array<any>>([])
    const [page, setPage] = useState(1)
    const [activeIndex, setActiveIndex] = useState(0)

    const geReel = useCallback(
        async () => {
            if (isFetchingRef.current) { return }
            setLoader(true)
            isFetchingRef.current = true
            const res = await getAllReels(product?.product_id ?? product?._id, page)
            setLoader(false)
            isFetchingRef.current = false
            if (res?.success) {
                if (Array.isArray(res?.data?.productList) && res?.data?.productList.length > 0) {
                    setReels((prev: any) => [...prev, ...res?.data?.productList]);
                    // setTotalPages(res?.data?.totalPages ?? null)
                }
            }
        },
        [product, page],
    )

    const reelsData = useMemo(() => {
        if (loader && reels.length > 0) {
            return [...reels, { type: 'loader' }];
        }

        return reels;
    }, [reels, loader]);

    useEffect(() => {
        geReel()
    }, [geReel, page])


    const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems?.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    }).current;

    const renderItem = useCallback(({ item }: any) => {
        if (item?.type === 'loader') {
            return (
                <View style={styles.reelContent}>
                    <ReelsSkeleton />
                </View>
            )
        }
        return (
            <View style={styles.reelContent}>
                <ProductReelsCard data={item} />
            </View>
        )
    }, [])

    return (
        <View style={[styles.container]}>
            <Header productData={reels[activeIndex]} />
            {
                loader === true && page === 1 ?
                    <ReelsSkeleton />
                    :
                    <FlatList
                        data={reelsData}
                        keyExtractor={(_, i) => i.toString()}
                        renderItem={renderItem}
                        pagingEnabled
                        decelerationRate="fast"
                        showsVerticalScrollIndicator={false}
                        snapToInterval={SCREEN_HEIGHT - 80} // 🔥 FORCE SNAP
                        snapToAlignment="start"
                        disableIntervalMomentum
                        onViewableItemsChanged={onViewableItemsChanged}
                        viewabilityConfig={{ itemVisiblePercentThreshold: 80 }}
                        getItemLayout={(_, index) => ({
                            length: SCREEN_HEIGHT - 80,
                            offset: (SCREEN_HEIGHT - 80) * index,
                            index,
                        })}
                        onMomentumScrollBegin={() => {
                            onEndReachedCalledDuringMomentum.current = false
                        }}
                        onEndReachedThreshold={0.5}
                        onEndReached={() => {
                            if (!onEndReachedCalledDuringMomentum.current) {
                                setPage(prev => prev + 1)
                                onEndReachedCalledDuringMomentum.current = true
                            }
                        }}
                    />
            }

        </View>
    )
}

export default Reels

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    reelContent: {
        height: SCREEN_HEIGHT - 80
    },
})