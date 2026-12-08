import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import CacheImage from '../../../shared/component/CacheImage'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import { icons } from '../../../shared/constants/icons'
import { showToast } from '../../../shared/utils/toastConfig'
import { addToWishlist, deleteFromWishlist } from '../../wishlist/wishlistApi'
import { useNavigation } from '@react-navigation/native'
import { useIsWishlistItem } from '../../wishlist/hooks/useIsWishlistItem'
import { setNotifyRequestProductId, setShowProductNotifyModal } from '../../product/productSlice'
import { useAppDispatch } from '../../../redux/store'
import CustomButton from '../../../shared/component/CustomButton'
import { logAnalyticsAddToCart, logAnalyticsAddToWishlist, logAnalyticsRemoveFromWishlist } from '../../../shared/analytics/events'
import { addToCart } from '../../product/productApi'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { setPendingAction, setShowAuthModal } from '../../auth/authSlice'

interface ReelsCardFooter {
    data?: Record<string, any>
}

const ReelsCardFooter: FC<ReelsCardFooter> = ({
    data
}) => {
    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const navigation = useNavigation<any>()
    const product_id = data?.product_id ?? data?._id
    const isWishListItem = useIsWishlistItem(product_id)
    const isOutOfStock = data?.inventory?.qty_available === 0
    // console.log(data);

    const onBuyNow = async () => {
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
        if (data?.inventory?.qty_available === 0) {
            showToast('error', 'Item is not available at this moment.')
            return
        }
        const res = await addToCart(product_id, true)
        if (res?.success) {
            showToast('success', 'Item Successfully added to cart')
            navigation.navigate('checkout', { isBuyNow: true })
        }
    }

    const onAddToCart = async () => {
        const res = await addToCart(product_id, false)
        if (res?.success) {
            logAnalyticsAddToCart(data)
            showToast('success', 'Item Successfully added to cart')
        }
    }

    const onNotify = async () => {
        dispatch(setNotifyRequestProductId(product_id))
        dispatch(setShowProductNotifyModal(true))
    }

    const onPressHeart = () => {
        if (isWishListItem) {
            deleteFromWishlist(product_id)
            logAnalyticsRemoveFromWishlist(data)
        } else {
            addToWishlist(product_id);
            logAnalyticsAddToWishlist(data)
        }
    }

    return (
        <View style={styles.container}>
            <CacheImage
                uri={data?.brand?.brand_logo_url}
                style={styles.logo}
                resizeMode='cover'
            />
            <TouchableOpacity style={{ flex: 1, justifyContent: 'center' }} onPress={() => navigation.navigate('individualbrand', { brand_slug: data?.brand?.slug })}>
                <Text style={styles.name}>{data?.brand?.brand_name}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.heartButton} onPress={onPressHeart}>
                <Image source={isWishListItem ? icons.heartfill : icons.heart2} style={styles.icon} resizeMode='contain' />
            </TouchableOpacity>
            {
                isOutOfStock ?
                    <CustomButton
                        image={icons.bellwhite}
                        label='Notify Me'
                        containerStyle={{
                            height: 35,
                            width: '35%'
                        }}
                        onPress={onNotify}
                    />
                    :
                    <View style={styles.buttons}>
                        <TouchableOpacity style={styles.cartButton} onPress={onAddToCart}>
                            <Image source={icons.cart2} resizeMode='contain' style={styles.icon} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.labelButton} onPress={onBuyNow}>
                            <Text style={styles.buttonLabel}>Buy Now</Text>
                        </TouchableOpacity>
                    </View>
            }

        </View>
    )
}

export default memo(ReelsCardFooter)


const styles = StyleSheet.create({
    container: {
        top: 50,
        flexDirection: 'row',
        // alignItems: 'center',
        backgroundColor: colors.white,
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderBottomRightRadius: 12,
        borderBottomLeftRadius: 12,
        boxShadow: [
            {
                offsetX: 0,
                offsetY: 2,
                blurRadius: 5,
                spreadDistance: -1,
                color: colors.grey12,
            },
        ],
    },
    logo: {
        width: ms(30),
        height: ms(30),
        borderRadius: 15,
        alignSelf: 'center',
        boxShadow: [
            {
                offsetX: 0,
                offsetY: 2,
                blurRadius: 5,
                spreadDistance: -1,
                color: colors.grey12,
            },
        ],
    },
    name: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black,
        marginLeft: 10
    },
    icon: {
        width: 20,
        height: 20
    },
    heartButton: {
        padding: 8,
    },
    buttons: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: colors.black,
        borderWidth: 1,
        borderRadius: 12,
        marginLeft: 10
    },
    cartButton: {
        paddingHorizontal: 10,
        borderRightColor: colors.black,
        borderRightWidth: 1,
        paddingVertical: 5,
    },
    labelButton: {
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black
    }
})