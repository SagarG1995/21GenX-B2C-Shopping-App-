import { View, StyleSheet, FlatList, RefreshControl, Text } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import SearchBox from '../component/SearchBox'
import Slider from '../component/Slider'
import { useAppSelector } from '../../../redux/store'
import { ms } from '../../../shared/constants/scale'
import CmsRenderer from '../../../shared/cms/CmsRenderer'
import { fetchTemplatesData } from '../cmsApi'
import { WINDOW_WIDTH } from '../../../shared/constants/dimensions'
import HomeSkeleton from '../../../shared/skeleton/HomeSkeleton'
import AppFooterMenu from '../../../shared/component/AppFooterMenu'
import RandomProductListing from '../component/RandomProductListing'
import NotificationPermissionBottomSheet from '../../notification/component/NotificationPermissionBottomSheet'
import { recordClevertapEvent } from '../../../shared/clevertap/events'
import { setAnalyticsUserId } from '../../../shared/analytics/events'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { getRandomProducts } from '../../product/productApi'
import AllProductSkeleton from '../../../shared/skeleton/AllProductSkeleton'
import { getHomePageCMS, getSlider } from '../homeApi'
import { FestiveBackground } from '../component/FestiveBackground'
import AppReviewModal from '../../../shared/component/AppReviewModal'
import OfferMarquee from '../component/OfferMarquee'
import Snowfall from '../component/Snowfall'


const Home = () => {

    const isLoggedIn = useIsLoggedIn()
    const { cms } = useAppSelector(state => state.home)
    const { isNotificationGranted } = useAppSelector(s => s?.notification)
    const [loading, setLoading] = useState(true)
    const [openNotifyModal, setOpenNotifyModal] = useState(false)
    const [products, setProducts] = useState<any[]>([])

    useEffect(() => {
        setOpenNotifyModal(!isNotificationGranted);
    }, [isNotificationGranted]);

    const loadData = useCallback(async () => {
        setLoading(true)
        await Promise.allSettled([
            getRandomProducts(20)
        ]).then(response => {
            if (response[0]?.status === 'fulfilled') {
                if (response[0]?.value?.success) {
                    setProducts(response[0]?.value?.data?.productList || [])
                }
            }
        }).finally(() => setLoading(false))
    }, [])

    useEffect(() => {
        loadData()
        recordClevertapEvent('landing_page_viewed')
    }, [loadData])

    const loadMore = async () => {
        setLoading(true)
        await Promise.allSettled([
            getSlider('?title=Top Section'),
            getHomePageCMS(),
            getRandomProducts(20)
        ]).then(response => {
            if (response[2]?.status === 'fulfilled') {
                if (response[2]?.value?.success) {
                    setProducts(response[2]?.value?.data?.productList || [])
                }
            }
        }).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (!isLoggedIn) return
        setAnalyticsUserId()
    }, [isLoggedIn])

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50,
        minimumViewTime: 30,
    })

    const fetchSection = useCallback(async (item: any) => {
        const id = item?.id;

        if (!id) return;
        // if (loadedSections.has(id) || loadingSections.has(id)) return;
        // loadingSections.add(id);
        try {
            await fetchTemplatesData(item);
            // loadedSections.add(id);
        } finally {
            // loadingSections.delete(id);
        }
    }, []);

    useEffect(() => {
        if (!cms || cms?.length === 0) return
        const initialItems = (cms ?? []);
        // console.log('initialItems', initialItems);

        initialItems.forEach((item) => {
            fetchSection(item);
        });
    }, [cms, fetchSection]);

    const onViewableItemsChanged = useRef(
        async ({ viewableItems }: any) => {
            const sectionsToLoad = viewableItems.filter((v: any) => {
                const id = v.item?.id;
                return (
                    id
                );
            });
            await Promise.all(
                sectionsToLoad.map((v: { item: any }) => fetchSection(v.item))
            );
        }
    );

    const renderItem = ({ item }: any) => <CmsRenderer data={item} />

    const listHeaderComponent = useCallback(() =>
        <Slider
            height={(WINDOW_WIDTH - 15) * 0.7}
        />
        , [])

    // const listHeaderComponent = useCallback(() =>
    //     <FestiveBackground type={'diwali'}>
    //         <Header transparent />
    //         <SearchBox />
    //         <View style={{ marginTop: 10, paddingHorizontal: 7 }}>
    //             <Slider
    //                 height={(WINDOW_WIDTH - 15) * 0.7}
    //                 containerStyle={{ height: (WINDOW_WIDTH - 15) * 0.7 }}
    //             />
    //         </View>
    //         {/* Ekhane Flat ₹300 Off strip ta add korte paro CMS theke */}
    //     </FestiveBackground>
    //     , [])

    const listEmptyComponent = useCallback(() =>
        (loading) ? <HomeSkeleton /> : null
        , [loading])

    const separator = useCallback(() => <View style={styles.separator} />, [])

    const listFooterComponent = useCallback(() => {
        if (loading) {
            return <AllProductSkeleton showBanner={false} />
        }
        return (
            <RandomProductListing
                products={products}
            />
        )
    }, [loading, products])

    return (
        <View style={styles.container}>
            <Header />
            <SearchBox />
            {
                Date.now() < new Date('2026-11-27T23:59:59').getTime() &&
                <OfferMarquee />
            }
            <Snowfall count={30} />
            <FlatList
                data={cms}
                removeClippedSubviews={false}
                initialNumToRender={5}
                maxToRenderPerBatch={5}
                windowSize={21}
                updateCellsBatchingPeriod={50}
                keyExtractor={(item) => item?.id + ''}
                renderItem={renderItem}
                ListHeaderComponent={listHeaderComponent}
                ListEmptyComponent={listEmptyComponent}
                ListFooterComponent={listFooterComponent}
                ItemSeparatorComponent={separator}
                style={styles.listStyle}
                contentContainerStyle={styles.listContainer}
                // viewabilityConfig={viewabilityConfig.current}
                // onViewableItemsChanged={onViewableItemsChanged.current}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={loadMore} />}
            />
            <AppFooterMenu />
            {
                openNotifyModal &&
                <NotificationPermissionBottomSheet onClose={() => setOpenNotifyModal(false)} />
            }
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listStyle: {
        // marginTop: ms(10)
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: ms(30)
    },
    separator: {
        height: ms(20)
    }
})
