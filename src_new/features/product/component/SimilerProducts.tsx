import { View, Text, StyleSheet } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { getSimilerProductView } from '../productApi'
import HorizontalProductView from '../../../shared/component/HorizontalProductView'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { useAppSelector } from '../../../redux/store'
import { useRoute } from '@react-navigation/native'

const SimilerProducts = () => {
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])

    const [products, setProducts] = useState([])

    const getSimilertProducts = useCallback(async () => {
        const res = await getSimilerProductView(productDetailsMeta?.parent_category?._id, productDetailsMeta?.sub_category?._id, productDetailsMeta?.child_category?._id)
        if (res?.success) {
            setProducts(res?.data?.productList || [])
        }
    }, [productDetailsMeta?.child_category?._id, productDetailsMeta?.parent_category?._id, productDetailsMeta?.sub_category?._id])

    useEffect(() => {
        getSimilertProducts()
    }, [getSimilertProducts])

    if (!products.length) return null
    return (
        <View style={styles.container}>
            <Text style={styles.heading1}>
                You Might Also Want
            </Text>
            <Text style={styles.heading2}>
                Similar Products
            </Text>
            <HorizontalProductView
                data={products}
                listStyle={{ marginTop: ms(15) }}
                listContainerStyle={{ paddingHorizontal: ms(15), }}
            />
        </View>
    )
}

export default memo(SimilerProducts)
const styles = StyleSheet.create({
    container: {
        marginTop: ms(35)
    },
    heading1: {
        fontFamily: fonts.regular,
        fontSize: nf(13),
        color: colors.black,
        textTransform: 'uppercase',
        marginLeft: 15
    },
    heading2: {
        fontFamily: fonts.semiBold,
        fontSize: nf(18),
        color: colors.black,
        textTransform: 'uppercase',
        marginTop: 5,
        marginLeft: 15
    }
})