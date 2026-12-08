/* eslint-disable react-hooks/exhaustive-deps */
import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useRoute } from '@react-navigation/native'
import { addToRecentViewBrand, getBrandCMSData } from '../brandApi'
import Header from '../component/Header'
import { useAppSelector } from '../../../redux/store'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import TabButton from '../component/TabButton'
import ProductCard from '../../../shared/component/ProductCard'
import { getProductsByBrandSlug } from '../../product/productApi'
import { showToast } from '../../../shared/utils/toastConfig'
import { ms } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CMSWebViewRenderer from '../component/CMSWebViewRenderer'
import AllProductSkeleton from '../../../shared/skeleton/AllProductSkeleton'

const BrandDetails = () => {
    const loadingRef = useRef(false)
    const pageRef = useRef(1)
    const onEndReachedCalledDuringMomentum = useRef(false)
    const route = useRoute<any>()
    const brand_slug = route?.params?.brand_slug;
    const showProduct = route?.params?.show_product
    const { isLoggedIn } = useAppSelector(state => state?.auth)

    const [banner, setBanner] = useState('')
    const [activeTab, setActiveTab] = useState(showProduct ? 'product' : 'home')
    const [products, setProducts] = useState<any[]>([])
    const [hasMore, setHasMore] = useState(true)

    const PAGE_SIZE = 10
    const isGrid = activeTab !== 'home';
    const aspectRatio = useImageAspectRatio(banner) || 1


    const getCms = useCallback(async (slug: string) => {
        const res = await getBrandCMSData(slug)
        if (res?.success) {
            setBanner(res?.data?.data?.brand_banner)
            if (isLoggedIn) addToRecentViewBrand(res?.data?.data?.brand_id)
        }
    }, [isLoggedIn])

    // Page number argument hisebe nebo, ref er upor depend korbo na
    const getProducts = useCallback(async (slug: string, pageNumber: number) => {
        if (loadingRef.current) return
        loadingRef.current = true
        try {
            const res = await getProductsByBrandSlug(slug, pageNumber, PAGE_SIZE)
            if (res?.success) {
                const newProducts = res?.data?.productList || []
                if (pageNumber === 1) {
                    setProducts(newProducts)
                } else {
                    setProducts(prev => [...prev, ...newProducts])
                }
                // 10 er kom asle bujhbo ar data nei
                setHasMore(newProducts.length === PAGE_SIZE)
                pageRef.current = pageNumber
            }
        } catch (err) {
            console.log(err);
            showToast('error', "Could Not Load Products.")
        } finally {
            loadingRef.current = false
        }
    }, [brand_slug])

    // Deeplink e brand_slug change hole sob reset
    useEffect(() => {
        if (!brand_slug) return
        pageRef.current = 1
        setProducts([])
        setHasMore(true)
        onEndReachedCalledDuringMomentum.current = false

        getCms(brand_slug)
        getProducts(brand_slug, 1)
    }, [brand_slug]) // sudhu brand_slug er upor

    const loadMore = useCallback(() => {
        if (loadingRef.current || !hasMore || !isGrid) return
        getProducts(brand_slug, pageRef.current + 1)
    }, [hasMore, brand_slug, isGrid, getProducts])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const listFooter = useCallback(() => {
        if (loadingRef.current) {
            return <AllProductSkeleton showBanner={false} />
        }
    }, [])
    return (
        <View style={styles.container}>
            <Header />
            <View style={styles.bannerContainer}>
                <CacheImage uri={banner} resizeMode='contain' style={[styles.banner, { aspectRatio }]} />
            </View>
            <TabButton activeTab={activeTab} onChangeTab={setActiveTab} />

            {!isGrid ? (
                <CMSWebViewRenderer brandSlug={brand_slug} />
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item?._id + ''}
                    renderItem={({ item }) => <ProductCard data={item} />}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-evenly' }}
                    ItemSeparatorComponent={separator}
                    contentContainerStyle={styles.listContainer}
                    ListFooterComponent={listFooter}
                    onMomentumScrollBegin={() => {
                        onEndReachedCalledDuringMomentum.current = false
                    }}
                    onEndReached={() => {
                        if (!onEndReachedCalledDuringMomentum.current) {
                            onEndReachedCalledDuringMomentum.current = true
                            loadMore()
                        }
                    }}
                    onEndReachedThreshold={0.3}
                />
            )}
        </View>
    )
}

export default BrandDetails

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bgcolor },
    bannerContainer: { width: SCREEN_WIDTH, maxHeight: SCREEN_HEIGHT * 0.16, overflow: 'hidden' },
    banner: { width: '100%' },
    separator: { marginTop: ms(15) },
    listContainer: { flexGrow: 1, paddingBottom: ms(30) }
})