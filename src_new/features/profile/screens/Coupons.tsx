import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import CouponCard from '../component/CouponCard'
import { ms } from '../../../shared/constants/scale'
import CouponViewBottomSheet from '../component/CouponViewBottomSheet'
import { getCheckoutCoupons } from '../../cart/cartApi'
import CouponSkeleton from '../../../shared/skeleton/CouponSkeleton'

const Coupons = () => {

    const [coupons, setCoupons] = useState([])
    const [loading, setLoading] = useState(false)
    const [isOpen, setIsopen] = useState(false)
    const [modalData, setModalData] = useState(null)

    const getCoupons = useCallback(async () => {
        setLoading(true)
        const res = await getCheckoutCoupons()
        setLoading(false)
        if (res?.success) {
            setCoupons(res?.data?.coupons || [])
        }

    }, [])

    useEffect(() => {
        getCoupons()
    }, [getCoupons])

    const onShowMore = useCallback((data: any) => {
        setIsopen(true)
        setModalData(data)
    }, [])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <CouponCard
                data={item}
                onShowMore={onShowMore}
            />
        )
    }, [onShowMore])
    const separator = useCallback(() => <View style={styles.separator} />, [])
    return (
        <View style={styles.container}>
            <Header heading='All Coupons' />
            {
                loading ?
                    <CouponSkeleton />
                    :
                    <FlatList
                        data={coupons}
                        keyExtractor={(_, index) => index + ''}
                        renderItem={renderItem}
                        contentContainerStyle={styles.content}
                        ItemSeparatorComponent={separator}

                    />
            }
            {
                isOpen &&
                <CouponViewBottomSheet data={modalData} onClose={() => setIsopen(false)} />
            }
        </View>
    )
}

export default Coupons

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingBottom: ms(30),
        paddingTop: ms(15)
    },
    separator: {
        marginTop: ms(15)
    }
})