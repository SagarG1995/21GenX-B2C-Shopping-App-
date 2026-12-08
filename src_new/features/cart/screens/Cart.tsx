/* eslint-disable react-hooks/exhaustive-deps */
import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useRef, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { useFocusEffect, useRoute } from '@react-navigation/native'
import { getCartItems, getCartListCount } from '../cartApi'
import DeliveryCard from '../component/DeliveryCard'
import { ms } from '../../../shared/constants/scale'
import { useAppSelector } from '../../../redux/store'
import CartItemCard from '../component/CartItemCard'
import CouponsCard from '../component/CouponsCard'
import WalletCard from '../component/WalletCard'
import GiftPackaging from '../component/GiftPackaging'
import PriceSummary from '../component/PriceSummary'
import EmptyPage from '../../../shared/component/EmptyPage'
import FooterButtons from '../component/FooterButtons'
import SaveLater from '../component/SaveLater'
import CartSkeleton from '../../../shared/skeleton/CartSkeleton'
import { recordClevertapEvent } from '../../../shared/clevertap/events'

const Cart = () => {

    const flatListRef = useRef<FlatList>(null)
    const isBuyNow = useRoute<any>()?.params?.isBuyNow || false
    const { cartItems, selectedCoupon, isWalletAdded } = useAppSelector(state => state.cart)
    const { paymentMode } = useAppSelector(state => state.payment)

    const [loading, setLoading] = useState(true)

    const getCart = useCallback(async () => {
        if (!cartItems?.length)
            setLoading(true)
        await getCartItems(isBuyNow)
        setLoading(false)
    }, [selectedCoupon, isWalletAdded, paymentMode?.mode])

    useFocusEffect(
        React.useCallback(() => {
            getCart()
            getCartListCount()
            recordClevertapEvent('cart_viewed')
        }, [getCart])
    )

    const listHeader = useCallback(() => {
        if (cartItems?.length === 0) return null
        return (
            <DeliveryCard />
        )
    }, [cartItems?.length])

    const listFooter = useCallback(() => {
        return (
            <>
                {
                    cartItems?.length !== 0 &&
                    <>
                        <CouponsCard isBuyNow={isBuyNow} />
                        <WalletCard />
                        <GiftPackaging />
                        <PriceSummary isBuyNow={isBuyNow} />
                    </>
                }
                <SaveLater isBuyNow={isBuyNow} />
            </>
        )
    }, [cartItems?.length])

    const renderItem = useCallback(({ item, index }: any) => {
        return (
            <CartItemCard data={item} isBuyNow={isBuyNow} pindex={index} />
        )
    }, [])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const emptyList = useCallback(() => !loading && <EmptyPage page={'checkout'} />, [loading])

    return (
        <View style={styles.container}>
            <Header heading='Cart' />

            {
                loading ?
                    <CartSkeleton />
                    :
                    <FlatList
                        ref={flatListRef}
                        data={cartItems}
                        keyExtractor={(item) => item?._id + ''}
                        renderItem={renderItem}
                        ListHeaderComponent={listHeader}
                        ListFooterComponent={listFooter}
                        ListEmptyComponent={emptyList}
                        contentContainerStyle={styles.listContainer}
                        ItemSeparatorComponent={separator}
                        removeClippedSubviews
                    />
            }
            {
                (!loading) &&
                <FooterButtons
                    isBuyNow={isBuyNow}
                    onPressPrice={() => {
                        flatListRef?.current?.scrollToEnd()
                    }}
                />
            }

        </View>
    )
}

export default Cart

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listContainer: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingTop: ms(15),
        paddingBottom: ms(30)
    },
    separator: {
        marginTop: 10
    }
})