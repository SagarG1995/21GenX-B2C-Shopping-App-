import { View, Text, StyleSheet, FlatList } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
// import { getProductHistory } from '../../history/historyApi'
// import { showToast } from '../../../shared/utils/toastConfig'
import ProductCard from '../../../shared/component/ProductCard'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { useAppDispatch } from '../../../redux/store'
import { setRecentVisitedProducts } from '../searchSlice'
import { getRecentProductView } from '../../product/productApi'

const RecentVisitedProducts = () => {
    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const [data, setData] = useState<any[]>([])

    const getProductData = useCallback(async (_date: any = '') => {
        // const filter = !date ? '' : date?.year + "-" + date?.month + "-" + date?.date
        // const res = await getProductHistory(filter)
        // if (res?.success) {
        //     setData(res?.data?.productList?.[0]?.product_list || [])
        //     dispatch(setRecentVisitedProducts(res?.data?.productList?.[0]?.product_list || []))
        // } else {
        //     showToast('error', res?.message)
        // }
        const res = await getRecentProductView()
        if (res?.success) {
            setData(res?.data?.data || [])
            dispatch(setRecentVisitedProducts(res?.data?.data || []))
        }
    }, [dispatch])

    useEffect(() => {
        if (isLoggedIn)
            getProductData()
    }, [getProductData, isLoggedIn])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard
                data={item}
            />
        )
    }, [])

    if (!data.length) return null
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Recently visited Products</Text>
            <FlatList
                data={data}
                keyExtractor={item => item?._id}
                renderItem={renderItem}
                horizontal
                style={{
                    marginTop: 15
                }}
                contentContainerStyle={{
                    gap: 15
                }}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    )
}

export default memo(RecentVisitedProducts)


const styles = StyleSheet.create({
    container: {
        marginTop: ms(25)
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.black
    },
    image: {
        width: ms(SCREEN_WIDTH / 4.5),
        height: ms(SCREEN_WIDTH / 4.5),
        borderRadius: 10,
        backgroundColor: colors.white
    }
})