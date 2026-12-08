import { View, Text, StyleSheet } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { getProductsByIds, getRecentProductView } from '../productApi'
import HorizontalProductView from '../../../shared/component/HorizontalProductView'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { useAppSelector } from '../../../redux/store'

const RecentViews = () => {

    const { isLoggedIn } = useAppSelector(state => state.auth)
    const { recentViewProducts } = useAppSelector(s => s?.product)
    const [products, setProducts] = useState([])

    const getRecentProductsByProductIds = useCallback(async () => {
        const res = await getProductsByIds(JSON.stringify(recentViewProducts))
        if (res?.success && res?.data?.productList) {
            setProducts(res?.data?.productList || [])
        }
    }, [recentViewProducts])

    const getRecentProducts = useCallback(async () => {
        const res = await getRecentProductView()
        if (res?.success) {
            setProducts(res?.data?.data || [])
        }
    }, [])

    useEffect(() => {
        if (isLoggedIn)
            getRecentProducts()
        else
            getRecentProductsByProductIds()
    }, [isLoggedIn, getRecentProducts, getRecentProductsByProductIds])

    if (!products.length) return

    return (
        <View style={styles.container}>
            <Text style={styles.heading1}>
                Pick Up Where You Left Off
            </Text>
            <Text style={styles.heading2}>
                Recently Viewed
            </Text>
            <HorizontalProductView
                data={products}
                listStyle={{ marginTop: ms(15) }}
                listContainerStyle={{
                    paddingHorizontal: ms(15)
                }}
            />
        </View>
    )
}

export default memo(RecentViews)
const styles = StyleSheet.create({
    container: {
        marginTop: ms(40)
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