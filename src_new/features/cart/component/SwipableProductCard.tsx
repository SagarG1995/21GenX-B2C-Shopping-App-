import { Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import ProductCardRightActions from './ProductCardRightActions';
import { ms, nf } from '../../../shared/constants/scale';
import Swipeable, { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import { SharedValue } from 'react-native-reanimated';
import CacheImage from '../../../shared/component/CacheImage';
import { fonts } from '../../../shared/constants/fonts';
import { colors } from '../../../shared/constants/colors';
import ProductCardLeftActions from './ProductCardLeftActions';
import Engraving from './Engraving';
import Incrementer from './Incrementer';
import { useNavigation } from '@react-navigation/native';

interface SwipableProductCardInterface {
    autoSwipe?: boolean
    data?: any
    isBuyNow?: boolean
}

const SwipableProductCard: FC<SwipableProductCardInterface> = ({
    autoSwipe = false,
    data,
    isBuyNow = false
}) => {
    const swipeableRef = useRef<SwipeableMethods>(null);
    const navigation = useNavigation<any>()
    const hasPercentage = (data?.discount_percentage !== undefined && +data?.discount_percentage !== 0) || (data?.percent_off !== undefined && +data?.percent_off !== 0)

    const hasStock = data?.qty_available > 0

    useEffect(() => {
        if (!autoSwipe) return
        const timer = setTimeout(() => {
            swipeableRef.current?.openRight();

            setTimeout(() => {
                swipeableRef.current?.close();
            }, 600);
        }, 300);
        return () => clearTimeout(timer);
    }, [autoSwipe]);

    const renderRightActions = useCallback(
        (
            progress: SharedValue<number>,
            translation: SharedValue<number>
        ) => {
            return (
                <ProductCardRightActions
                    progress={progress}
                    drag={translation}
                    data={data}
                    isBuyNow={isBuyNow}
                />
            )
        },
        [data, isBuyNow]
    )

    const renderLeftActions = useCallback(
        (
            progress: SharedValue<number>,
            translation: SharedValue<number>
        ) => {
            return (
                <ProductCardLeftActions
                    progress={progress}
                    drag={translation}
                    productId={data?.product_id}
                    isBuyNow={isBuyNow}
                />
            )
        },
        [data?.product_id, isBuyNow]
    )

    return (
        <Swipeable
            ref={swipeableRef}
            friction={2}
            enableTrackpadTwoFingerGesture
            rightThreshold={40}
            renderRightActions={renderRightActions}
            renderLeftActions={renderLeftActions}
            containerStyle={styles.container}
        >
            <View style={[styles.row, { backgroundColor: colors.white }]}>
                <TouchableOpacity onPress={() => navigation.navigate('productdetails', { product_id: data?.product_id })}>
                    {
                        !hasStock &&
                        <View style={styles.outOfStockContainer}>
                            <Text style={styles.outOfStockLabel}>Out Of Stock</Text>
                        </View>
                    }
                    <CacheImage
                        uri={data?.item_image}
                        resizeMode='cover'
                        style={styles.productImage}
                    />
                </TouchableOpacity>
                <View style={[styles.flex1]}>
                    <Text style={styles.name} numberOfLines={2}>{data?.product_name}</Text>
                    {
                        hasStock &&
                        <Incrementer
                            cartId={data?.cart_id}
                            productId={data?.product_id}
                            quantity={data?.order_qty}
                            isBuyNow={isBuyNow}
                        />
                    }
                </View>
                <View style={[]}>
                    <Text style={styles.price}>₹{data?.list_price}</Text>
                    {
                        hasPercentage &&
                        <Text style={styles.cutoff}>₹{data?.max_retail_price}</Text>
                    }
                    {
                        hasPercentage &&
                        <Text style={styles.percentage}>{data?.discount_percentage ?? data?.percent_off}%Off</Text>
                    }
                </View>
            </View>
            {
                data?.custom_name_engraving_offer &&
                <View style={{ paddingTop: 10, backgroundColor: colors.white }}>
                    <Engraving cartId={data?.cart_id || data?._id} />
                </View>
            }
        </Swipeable>
    )
}

export default memo(SwipableProductCard)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white
    },
    row: {
        flexDirection: 'row'
    },
    productImage: {
        width: ms(60),
        height: ms(60),
        borderRadius: 8
    },
    flex1: {
        flex: 1,
        paddingLeft: 8
    },
    outOfStockContainer: {
        position: 'absolute',
        zIndex: 1,
        width: ms(60),
        height: ms(60),
        borderRadius: 8,
        justifyContent: 'center',
        backgroundColor: colors.transparentBlack
    },
    outOfStockLabel: {
        textAlign: 'center',
        color: colors.white,
        fontSize: nf(10),
        fontFamily: fonts.medium
    },
    name: {
        fontFamily: fonts.regular,
        fontSize: nf(11),
        color: colors.black
    },
    price: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.black,
        textAlign: 'right'
    },
    cutoff: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.grey23,
        textDecorationLine: 'line-through',
        textAlign: 'right'
    },
    percentage: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.green2,
        textAlign: 'right'
    }
})