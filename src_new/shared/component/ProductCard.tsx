/* eslint-disable react-hooks/rules-of-hooks */

import { View, Text, StyleSheet, TouchableOpacity, Pressable, Image } from 'react-native'
import React, { FC, memo, useCallback, useMemo } from 'react'
import { SCREEN_WIDTH } from '../constants/dimensions'
import { useImageAspectRatio } from '../hooks/useImageAspectRatio'
import { colors } from '../constants/colors'
import { icons } from '../constants/icons'
import { ms, nf } from '../constants/scale'
import { fonts } from '../constants/fonts'
import { images } from '../constants/images'
import LinearGradient from 'react-native-linear-gradient'
import RenderProductBadge from './RenderProductBadge'
import { useNavigation } from '@react-navigation/native'
import { addToWishlist, deleteFromWishlist } from '../../features/wishlist/wishlistApi'
import { useIsWishlistItem } from '../../features/wishlist/hooks/useIsWishlistItem'
import { useAppDispatch } from '../../redux/store'
import { setNotifyRequestProductId, setShowProductNotifyModal } from '../../features/product/productSlice'
import { useIsNotifiedItem } from '../../features/product/hooks/useIsNotifiedItem'
import { logAnalyticsAddToCart, logAnalyticsAddToWishlist, logAnalyticsRemoveFromWishlist } from '../analytics/events'
import { addToCart } from '../../features/product/productApi'
import CacheImage from './CacheImage'


interface ProductCardInterface {
    containerStyle?: any,
    data?: any,
    cardDividingRatio?: number,
    fixedAspectRatio?: number
    showShadow?: boolean
}

const ProductCard: FC<ProductCardInterface> = ({
    containerStyle,
    data,
    fixedAspectRatio = 1,
    cardDividingRatio = 2.3,
    showShadow = false
}) => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()

    const product_id = data?._id
    const isWishListItem = useIsWishlistItem(product_id)
    const isNotifiedItem = useIsNotifiedItem(product_id)
    // const isCartItem = useIsCartItem(product_id)

    const brandName =
        data?.brand_name ??
        data?.product_brands?.brand_name ??
        data?.brand?.brand_name ??
        '';

    const itemName =
        data?.product_details?.item_name ?? data?.item_name ?? '';

    const listPrice = data?.inventory?.list_price ?? data?.list_price ?? 0;
    const mrp = data?.inventory?.max_retail_price ?? 0;
    const hasDiscount = !!data?.inventory?.discount_percent;
    const isOutOfStock = data?.inventory?.qty_available === 0

    const imageUri = useMemo(() => {
        return (
            data?.main_img ??
            data?.product_image ??
            data?.product_images?.main_img ??
            null
        );
    }, [data]);

    const aspectRatio = fixedAspectRatio ?? (useImageAspectRatio(imageUri) || 1);


    const onAddToCart = useCallback(async () => {
        await addToCart(product_id, false)
        logAnalyticsAddToCart(data)
    }, [product_id, data])

    const onPressHeart = useCallback(() => {
        if (isWishListItem) {
            deleteFromWishlist(product_id)
            logAnalyticsRemoveFromWishlist(data)
        } else {
            addToWishlist(product_id)
            logAnalyticsAddToWishlist(data)
        }
    }, [product_id, isWishListItem, data])

    const onNotify = async () => {
        dispatch(setNotifyRequestProductId(product_id))
        dispatch(setShowProductNotifyModal(true))
    }


    const renderBatch = useMemo(() => {
        if (!data?.badge || data.badge.trim().length === 0) { return null }
        return <RenderProductBadge label={data?.badge} />
    }, [data?.badge])

    return (
        <TouchableOpacity
            style={[styles.container, containerStyle, { width: SCREEN_WIDTH / cardDividingRatio }, showShadow && styles.shadow]}
            // onPress={() => navigation.navigate("productdetails", {
            //     product_id: data?.product_id || data?._id
            // })}
            onPress={() => navigation.navigate('reels', { product: data })}
        >
            <View style={[styles.imageContainer, { aspectRatio }]} >
                <TouchableOpacity style={styles.topRightButton} onPress={onPressHeart}>
                    <Image source={isWishListItem ? icons.heartfill : icons.heart2} style={styles.icon} />
                </TouchableOpacity>
                {
                    renderBatch
                }
                <CacheImage uri={imageUri} showSkeleton style={styles.image} resizeMode="cover" />
                {
                    isOutOfStock &&
                    <View style={styles.oosView}>
                        <Text style={styles.oosLabel}>Out of Stock</Text>
                    </View>
                }
            </View>
            <View style={styles.details}>
                <Pressable
                    style={styles.iconWrapper}
                    onPress={isOutOfStock ? onNotify : onAddToCart}
                >
                    {
                        !isOutOfStock ?
                            <Image source={images.productcardcarticon} style={styles.cartIcon} resizeMode="contain" />
                            :
                            isNotifiedItem ?
                                <Image source={images.productcardbellicontick} style={styles.cartIcon} resizeMode="contain" />
                                :
                                <Image source={images.productcardbellicon} style={styles.cartIcon} resizeMode="contain" />
                    }
                </Pressable>
                <Text allowFontScaling={false} style={[styles.text, styles.brand]} numberOfLines={1} ellipsizeMode="tail">
                    {brandName}
                </Text>

                <Text allowFontScaling={false} style={[styles.text, styles.mt_5]} numberOfLines={1} ellipsizeMode="tail">
                    {itemName}
                </Text>

                {
                    data?.campaign &&
                    <LinearGradient
                        colors={colors.campaignRibbon}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.campaignContainer}
                    >
                        <View style={styles.campaignRowContainer}>
                            <Text
                                style={[styles.campaignTitle, { maxWidth: '50%' }]}
                                numberOfLines={1}
                            >
                                {data?.campaign?.campaign_title}
                            </Text>
                            <Text
                                style={[styles.campaignPrice, { flexShrink: 0, marginLeft: 8 }]}
                                numberOfLines={1}
                            >
                                ₹{data?.campaign?.campaign_list_price}
                            </Text>
                            <Text
                                style={[styles.campaignPrice, { flexShrink: 0, marginLeft: 8 }]}
                                numberOfLines={1}
                            >
                                {data?.campaign?.discounted_discount_percent}% off
                            </Text>
                        </View>
                    </LinearGradient>
                }

                <View style={[styles.priceRow, data?.campaign && { marginTop: 0 }]}>
                    <Text allowFontScaling={false} style={[styles.text, styles.listPrice]}>₹{listPrice}</Text>
                    {hasDiscount && (
                        <Text allowFontScaling={false} style={[styles.text, { marginLeft: 10, textDecorationLine: 'line-through' }]} numberOfLines={1}>
                            ₹{mrp}
                        </Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default memo(ProductCard)


const styles = StyleSheet.create({
    container: {
        borderRadius: 10,
        overflow: 'hidden',
    },
    shadow: {
        boxShadow: [
            {
                offsetX: 1,
                offsetY: 1,
                blurRadius: 5,
                spreadDistance: -2,
                color: colors.grey1,
            },
        ],
    },
    mt_5: {
        marginTop: 5
    },
    imageContainer: {
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
        // backgroundColor: colors.red1,
    },
    image: {
        width: '100%',
        height: '100%',
        alignSelf: 'center',
    },
    topRightButton: {
        width: ms(30),
        height: ms(30),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        backgroundColor: colors.white,
        position: 'absolute',
        zIndex: 9,
        right: 10,
        top: 10
    },
    icon: {
        width: 20,
        height: 20
    },
    oosView: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.transparentBlack3,
        position: 'absolute',
        zIndex: 9,
        justifyContent: 'center'
    },
    oosLabel: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.white,
        backgroundColor: colors.transparentBlack2,
        paddingVertical: 5,
        textAlign: 'center'
    },
    details: {
        flex: 1,
        paddingHorizontal: 10,
        paddingBottom: 10,
        backgroundColor: colors.bgcolor,
    },
    iconWrapper: {
        alignItems: 'center',
        marginTop: -43,
    },
    cartIcon: {
        width: ms(72),
        height: ms(72),
    },
    text: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        textAlign: 'center',
    },
    brand: {
        fontFamily: fonts.semiBold,
    },
    listPrice: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 5,
    },
    campaignContainer: {
        marginVertical: 5,
        marginTop: 6,
        padding: 2,
        borderRadius: 8,
    },
    campaignTitle: {
        fontFamily: fonts.bold,
        fontSize: 8,
        color: colors.black
    },
    campaignPrice: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black,
        maxWidth: 80,
    },
    campaignRowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingHorizontal: 5,
    },
})
