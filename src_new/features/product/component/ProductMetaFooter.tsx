import { View, StyleSheet } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import CMSWebViewRenderer from './CMSWebViewRenderer'
import RecentViews from './RecentViews'
import SimilerProducts from './SimilerProducts'
import ThreeDCarousel from '../../../shared/component/ThreeDCarousel'
import { useAppSelector } from '../../../redux/store'
import { getMoreProductByBrand } from '../productApi'
import { useRoute } from '@react-navigation/native'

const ProductMetaFooter = () => {

    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state?.product.productDetailsMeta[product_id])
    const [moreProducts, setMoreProducts] = useState([])

    const getMoreProduct = useCallback(async () => {
        const res = await getMoreProductByBrand(productDetailsMeta?.brand?._id)
        if (res?.success) {
            setMoreProducts(res?.data?.productList || [])
        }
    }, [productDetailsMeta?.brand?._id])



    useEffect(() => {
        getMoreProduct()
    }, [getMoreProduct])

    return (
        <View style={[styles.container]}>
            <CMSWebViewRenderer />
            <ThreeDCarousel
                title='The Collection'
                subtitle={'More Products From ' + productDetailsMeta?.brand?.brand_name}
                items={moreProducts}
            />
            <SimilerProducts />
            <RecentViews />
        </View>
    )
}

export default memo(ProductMetaFooter)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: "red"
    }
})