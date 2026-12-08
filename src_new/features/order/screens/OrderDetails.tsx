import { View, StyleSheet, FlatList, Text, Image } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import OrderStatusHeader from '../component/OrderStatusHeader'
import { useRoute } from '@react-navigation/native'
import { getOrderDetails } from '../orderApi'
import { useAppSelector } from '../../../redux/store'
import OrderProductCard from '../component/OrderProductCard'
import OrderDetailsMeta from '../component/OrderDetailsMeta'
import InvoiceDetails from '../component/InvoiceDetails'
import FooterButtons from '../component/FooterButtons'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { images } from '../../../shared/constants/images'
import OrderdetailsSkeleton from '../../../shared/skeleton/OrderdetailsSkeleton'
import OrderFeedbackBottomSheet from '../component/OrderReviewBottomSheet'

const OrderDetails = () => {

    const { orderDetails } = useAppSelector(s => s?.order)
    const route = useRoute<any>()?.params
    const order_id = route?.order_id

    const [loading, setLoading] = useState(false)
    const [reviewProduct, setReviewProduct] = useState(null)
    const [openReviewModal, setOpenReviewModal] = useState(false)


    const getDetails = useCallback(async () => {
        setLoading(true)
        await getOrderDetails(order_id)
        setLoading(false)
    }, [order_id])

    useEffect(() => {
        getDetails()
    }, [getDetails])

    const handleReviewSuccess = useCallback(async () => {
        setReviewProduct(null)
        await getDetails() // getOrderDetails(order_id) er bodole getDetails call koro
    }, [getDetails])

    const header = useCallback(() => {
        return (
            <OrderStatusHeader
                containerStyle={{
                    marginBottom: 20
                }}
            />
        )
    }, [])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <OrderProductCard
                data={item}
                isDelivered={orderDetails?.order_status === 'delivered'}
                onPressReview={() => { setOpenReviewModal(true); setReviewProduct(item) }}
            />
        )
    }, [orderDetails])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const footer = useCallback(() => {
        return (
            <>
                <OrderDetailsMeta />
                <InvoiceDetails />
                <FooterButtons />
            </>
        )
    }, [])
    return (
        <View style={styles.container}>
            <Header heading='Order Details' />
            <View style={styles.content}>
                {
                    loading ?
                        <OrderdetailsSkeleton />
                        :
                        orderDetails ?
                            <FlatList
                                data={orderDetails?.orders}
                                keyExtractor={(_, i) => i + ''}
                                renderItem={renderItem}
                                ListHeaderComponent={header}
                                ItemSeparatorComponent={separator}
                                ListFooterComponent={footer}
                                contentContainerStyle={{
                                    flexGrow: 1
                                }}
                                showsVerticalScrollIndicator={false}
                            />
                            :
                            <View>
                                <Image source={images.emptysearch} resizeMode='contain' style={styles.emptyImage} />
                                <Text style={styles.notfound}>Order Not Found</Text>
                            </View>
                }
            </View>

            {
                openReviewModal &&
                <OrderFeedbackBottomSheet
                    product={reviewProduct}
                    onClose={() => setOpenReviewModal(false)}
                    onSuccess={handleReviewSuccess}
                />
            }

        </View>
    )
}

export default OrderDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    content: {
        flex: 1,
        padding: 10,
        backgroundColor: colors.white,
        marginHorizontal: 15,
        marginVertical: 10,
        borderRadius: 8
    },
    separator: {
        marginTop: 10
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