import { View, StyleSheet, FlatList, Image, Text } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { addToRecentProductView, getProductDetails } from '../productApi'
import { useRoute } from '@react-navigation/native'
import ProductMetaHeader from '../component/ProductMetaHeader'
import { colors } from '../../../../src/utils/colors'
import ProductMetaFooter from '../component/ProductMetaFooter'
import FooterButtons from '../component/FooterButtons'
import ProductDetailsSkeleton from '../../../shared/skeleton/ProductDetailsSkeleton'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { useAppDispatch } from '../../../redux/store'
import { setRecentViewProducts } from '../productSlice'
import { ms, nf } from '../../../shared/constants/scale'
import { images } from '../../../shared/constants/images'
import { fonts } from '../../../shared/constants/fonts'
import { logAnalyticsViewProductItem } from '../../../shared/analytics/events'
import { recordClevertapEvent } from '../../../shared/clevertap/events'

const ProductDetails = () => {

    const dispatch = useAppDispatch()
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const isLoggedIn = useIsLoggedIn()
    const [loading, setLoading] = useState(true)
    const [productNoFound, setProductNotFound] = useState(false)

    const getData = useCallback(async () => {
        setLoading(true)
        const res = await getProductDetails(product_id)
        setLoading(false)
        if (!res?.success) {
            setProductNotFound(true)
            return
        }
        if (isLoggedIn) {
            await addToRecentProductView(product_id)
            const data = res?.data?.[0]
            logAnalyticsViewProductItem(data)
            recordClevertapEvent('product_viewed', { product_id: data?._id })
        }
        if (!isLoggedIn && res?.success) {
            dispatch(setRecentViewProducts(res?.data?.[0]?._id))
        }

    }, [product_id, isLoggedIn, dispatch])

    useEffect(() => {
        getData()
    }, [getData])

    const listHeader = useCallback(() => {
        return <ProductMetaHeader />
    }, [])

    const listFooter = useCallback(() => {
        return <ProductMetaFooter />
    }, [])

    return (
        <View style={styles.container}>
            <Header />
            {
                loading ?
                    <ProductDetailsSkeleton />
                    :
                    productNoFound ?
                        <View>
                            <Image source={images.emptysearch} resizeMode='contain' style={styles.emptyImage} />
                            <Text style={styles.notfound}>Product Not Found</Text>
                        </View>
                        :
                        <FlatList
                            data={[]}
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={null}
                            ListHeaderComponent={listHeader}
                            ListFooterComponent={listFooter}
                            contentContainerStyle={{
                                flexGrow: 1,
                                paddingBottom: ms(30)
                            }}
                        />
            }
            <FooterButtons />
        </View>
    )
}

export default ProductDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white
    },
    emptyImage: {
        width: 100,
        height: 100,
        alignSelf: 'center'
    },
    notfound: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10
    },
})