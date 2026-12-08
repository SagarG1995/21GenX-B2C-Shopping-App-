import {
    View,
    StyleSheet,
    TouchableOpacity,
    Image,
    Text,
} from 'react-native'
import React, { FC, memo, useCallback, useEffect, useState } from 'react'

import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { colors } from '../../../../src/utils/colors'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { addToWishlist, deleteFromWishlist } from '../../wishlist/wishlistApi'
import { setPendingAction, setShowAuthModal } from '../../auth/authSlice'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useIsWishlistItem } from '../../wishlist/hooks/useIsWishlistItem'
import { useIsCartItem } from '../hooks/useIsCartItem'
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing,
    runOnJS,
} from 'react-native-reanimated';
import { setNotifyRequestProductId, setShowProductNotifyModal } from '../productSlice'
import { logAnalyticsAddToCart, logAnalyticsAddToWishlist, logAnalyticsRemoveFromWishlist } from '../../../shared/analytics/events'
import { addToCart } from '../productApi'

interface FooterButtonsInterface { }

const FooterButtons: FC<FooterButtonsInterface> = () => {

    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const isWishListItem = useIsWishlistItem(product_id)
    const isCartItem = useIsCartItem(product_id)
    const { isLoggedIn } = useAppSelector(state => state?.auth)
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])
    const rotation = useSharedValue(0);
    const bubbleOpacity = useSharedValue(1);
    const bubbleScale = useSharedValue(1);

    const [loading, setLoading] = useState(false)
    const [bNowLoading, setbNowLoading] = useState(false)
    const [showHelp, setShowHelp] = useState(true);


    useEffect(() => {
        // Wait 1s, then collapse the bubble
        bubbleOpacity.value = withDelay(
            1000,
            withTiming(0, { duration: 250 })
        );

        bubbleScale.value = withDelay(
            1000,
            withTiming(0, { duration: 250 }, (finished) => {
                if (finished) {
                    // Hide the bubble
                    runOnJS(setShowHelp)(false);

                    // Rotate the icon after the bubble disappears
                    rotation.value = withTiming(360, {
                        duration: 700,
                        easing: Easing.out(Easing.cubic),
                    });
                }
            })
        );
    }, [bubbleOpacity, bubbleScale, rotation]);

    const bubbleStyle = useAnimatedStyle(() => ({
        opacity: bubbleOpacity.value,
        transform: [
            { scaleX: bubbleScale.value },
            { scaleY: bubbleScale.value },
        ],
    }));

    const iconStyle = useAnimatedStyle(() => ({
        transform: [
            {
                rotate: `${rotation.value}deg`,
            },
        ],
    }));

    const isOutOfStock =
        productDetailsMeta?.inventory?.qty_available === 0

    const onAddToCart = useCallback(async (isBuyNow = false) => {
        if (isBuyNow) {
            setbNowLoading(true)
        } else {
            setLoading(true)
        }
        const res = await addToCart(product_id, isBuyNow)
        if (isBuyNow) {
            setbNowLoading(false)
        } else {
            setLoading(false)
        }
        if (res?.success) {
            logAnalyticsAddToCart(productDetailsMeta)
            if (isBuyNow) {
                navigation.navigate('checkout', { isBuyNow: true })
            }
        }
    }, [product_id, productDetailsMeta, navigation])

    const onBuyNow = useCallback(() => {
        if (!isLoggedIn) {
            dispatch(
                setPendingAction({
                    type: 'BUY_NOW',
                    productId: product_id,
                })
            );
            dispatch(setShowAuthModal(true));
            return;
        }

        onAddToCart(true);
    }, [isLoggedIn, onAddToCart, dispatch, product_id]);

    const onNotify = useCallback(async () => {
        dispatch(setNotifyRequestProductId(product_id))
        dispatch(setShowProductNotifyModal(true))
    }, [product_id, dispatch])

    const onPressHeart = useCallback(() => {
        if (isWishListItem) {
            deleteFromWishlist(product_id)
            logAnalyticsRemoveFromWishlist(productDetailsMeta)
        } else {
            addToWishlist(product_id)
            logAnalyticsAddToWishlist(productDetailsMeta)
        }
    }, [product_id, isWishListItem, productDetailsMeta])

    if (!productDetailsMeta) return null
    return (
        <View style={styles.container}>
            <View style={styles.chatContainer}>
                {showHelp && (
                    <Animated.View style={[styles.helpBubble, bubbleStyle]}>
                        <Text style={styles.helpText}>Need Help?</Text>
                    </Animated.View>
                )}

                <Animated.View style={iconStyle}>
                    <TouchableOpacity style={styles.chatButton} onPress={() => !isLoggedIn ? dispatch(setShowAuthModal(true)) : navigation.navigate('individualchat', { brand_logo: productDetailsMeta?.brand?.brand_logo_url, brand_name: productDetailsMeta?.brand?.brand_name, slug: productDetailsMeta?.brand?.slug, brand_id: productDetailsMeta?.brand?._id })}>
                        <Image
                            source={icons.chatblack}
                            style={styles.chatIcon}
                            tintColor={colors.white}
                        />
                    </TouchableOpacity>
                </Animated.View>
            </View>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('individualbrand', { brand_slug: productDetailsMeta?.brand?.slug })}>
                <Image
                    source={icons.shop2}
                    style={styles.icon}
                    resizeMode="contain"
                />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton} onPress={onPressHeart}>
                <Image
                    source={isWishListItem ? icons.heartfill : icons.heart2}
                    style={styles.icon}
                    resizeMode="contain"
                />
            </TouchableOpacity>

            {
                isOutOfStock ?
                    <CustomButton
                        image={icons.bell}
                        imageStyle={{
                            tintColor: colors.white
                        }}
                        label='Notify Me'
                        onPress={onNotify}
                        loading={loading}
                        labelStyle={[styles.buttonLabel,]}
                        containerStyle={[styles.button]}
                    />
                    :
                    <>
                        <CustomButton
                            image={icons.bag}
                            imageStyle={styles.buttonIcon}
                            label={isCartItem ? "Go To Cart" : 'Add To Cart'}
                            onPress={isCartItem ? () => navigation.navigate('checkout') : () => onAddToCart()}
                            loading={loading}
                            loaderColor={colors.black}
                            labelStyle={[styles.buttonLabel, styles.whiteButtonLabel]}
                            containerStyle={[styles.button, styles.whiteButton, isCartItem && { backgroundColor: colors.blue6 }]}
                        />
                        <CustomButton
                            label='Buy Now'
                            loading={bNowLoading}
                            labelStyle={styles.buttonLabel}
                            containerStyle={styles.button}
                            onPress={onBuyNow}
                        />
                    </>
            }
        </View>
    )
}

export default memo(FooterButtons)

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: ms(10),
        paddingVertical: ms(10),
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderTopWidth: 1,
        borderTopColor: colors.grey14,
        backgroundColor: colors.white
    },
    iconButton: {
        width: ms(30),
        height: ms(30),
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        width: '80%',
        height: '80%',
    },
    buttonIcon: {
        width: ms(17),
        height: ms(17),
    },
    button: {
        flex: 1,
        flexDirection: 'row',
    },
    whiteButton: {
        borderWidth: 1,
        borderColor: colors.grey1,
        backgroundColor: colors.white,
    },
    buttonLabel: {
        fontFamily: fonts.bold,
        fontSize: nf(11),
        color: colors.white,
        zIndex: 10,
        textAlign: 'center',
    },
    whiteButtonLabel: {
        color: colors.black,
    },
    chatButton: {
        width: 50,
        height: 50,
        borderRadius: 30,
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: [
            {
                offsetX: 1,
                offsetY: 1,
                blurRadius: 8,
                spreadDistance: 1,
                color: colors.grey1,
            },
        ],
    },
    chatIcon: {
        width: 30,
        height: 30,
    },
    chatContainer: {
        position: 'absolute',
        right: 15,
        top: -80,
        flexDirection: 'row',
        alignItems: 'center',
    },
    helpBubble: {
        backgroundColor: colors.green1,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        elevation: 4,
    },
    helpText: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.white,
    },
})