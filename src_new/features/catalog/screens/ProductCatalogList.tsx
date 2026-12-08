import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useRoute } from '@react-navigation/native'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import ProductCard from '../../../shared/component/ProductCard'
import EmptyPage from '../../../shared/component/EmptyPage'
import Banner from '../component/Banner'
import { getAllAwardsProducts, getAllCountryProducts, getAllUtilityProducts, getChildCategoryProducts } from '../catalogApi'
import AllProductSkeleton from '../../../shared/skeleton/AllProductSkeleton'

const ProductCatalogList = () => {

    const route = useRoute<any>()
    const params = route?.params

    const pageTitle = params?.pageTitle
    const category_slug = params?.category_slug
    const sub_category_slug = params?.sub_category_slug
    const child_category_slug = params?.child_category_slug
    const country_id = params?.country_id
    const country_slug = params?.country_slug
    const utility_tag = params?.utility_tag
    const award_id = params?.award_id
    const award_slug = params?.award_slug

    const is_category = category_slug || child_category_slug || sub_category_slug
    // const is_utility = utility_tag

    const [products, setProducts] = useState<any[]>([])
    const [loading, setLoading] = useState(false)


    const getCategoryProducts = useCallback(async () => {
        setLoading(true)
        const res = await getChildCategoryProducts(child_category_slug || category_slug, sub_category_slug)
        setLoading(false)
        if (res?.success) {
            setProducts(res?.data?.productList || [])
        }

    }, [category_slug, child_category_slug, sub_category_slug])

    const getUtilityProducts = useCallback(async () => {
        setLoading(true)
        const res = await getAllUtilityProducts(utility_tag)
        setLoading(false)
        if (res?.success) {
            setProducts(res?.data?.productList || [])
        }
    }, [utility_tag])

    const getProductByAwards = useCallback(async () => {
        setLoading(true)
        const res = await getAllAwardsProducts(award_slug)
        // console.log(res);
        setLoading(false)
        if (res?.success) {
            setProducts(res?.data?.productList || [])
        }
    }, [award_slug])

    const getProductByCountry = useCallback(async () => {
        setLoading(true)
        const res = await getAllCountryProducts(country_slug)
        setLoading(false)
        if (res?.success) {
            setProducts(res?.data?.productList || [])
        }
    }, [country_slug])

    useEffect(() => {
        if (category_slug || child_category_slug || sub_category_slug)
            getCategoryProducts()
        if (utility_tag) {
            getUtilityProducts()
        }
        if (award_id || award_slug) {
            getProductByAwards()
        }
        if (country_id || country_slug) {
            getProductByCountry()
        }
    }, [category_slug, child_category_slug, getCategoryProducts, sub_category_slug, getUtilityProducts, utility_tag, award_id, award_slug, getProductByAwards, country_id, country_slug, getProductByCountry])


    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard
                data={item}
            />
        )
    }, [])

    const empty = useCallback(() => <EmptyPage page="comingsoon" />, [])
    const separator = useCallback(() => <View style={styles.separator} />, [])
    const header = useCallback(() => <Banner />, [])

    return (
        <View style={styles.container}>
            <Header heading={pageTitle} />
            {
                loading ?
                    <AllProductSkeleton page={is_category ? 'category' : ''} />
                    :
                    <FlatList
                        data={products}
                        keyExtractor={(item) => item?._id}
                        renderItem={renderItem}
                        columnWrapperStyle={{ justifyContent: 'space-evenly' }}
                        numColumns={2}
                        ListEmptyComponent={empty}
                        ListHeaderComponent={header}
                        removeClippedSubviews
                        initialNumToRender={10}
                        maxToRenderPerBatch={10}
                        windowSize={9}
                        contentContainerStyle={styles.content}
                        ItemSeparatorComponent={separator}
                    />
            }

        </View>
    )
}

export default ProductCatalogList


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    content: {
        flexGrow: 1,
        paddingTop: 15,
        paddingBottom: 30,
        backgroundColor: colors.bgcolor,
    },
    bannerContainer: {
        width: SCREEN_WIDTH - 32,
        marginBottom: 20,
        overflow: 'hidden'
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
    },
    separator: {
        marginTop: 15
    }
})