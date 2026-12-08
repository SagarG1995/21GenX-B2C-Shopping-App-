import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Image } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { onShareProduct } from '../../../shared/share/productShare'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import { showToast } from '../../../shared/utils/toastConfig'
import { addToCart } from '../../product/productApi'
import { useNavigation } from '@react-navigation/native'
import { addToWishlist, deleteFromWishlist } from '../../wishlist/wishlistApi'
import { logAnalyticsAddToWishlist, logAnalyticsRemoveFromWishlist } from '../../../shared/analytics/events'
import { useIsWishlistItem } from '../../wishlist/hooks/useIsWishlistItem'
import BlurView from '@sbaiahmed1/react-native-blur'
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions'

interface CTAButtons {
    data?: any,
}

const CTAButtons: FC<CTAButtons> = ({
    data
}) => {
    const navigation = useNavigation<any>()
    const product_id = data?.product_id ?? data?._id
    const isWishListItem = useIsWishlistItem(product_id)

    const [loadingShare, setLoadingShare] = useState(false)
    const [loadingBuyNow, setLoadingBuyNow] = useState(false)
    const [loadingSave, setLoadingSave] = useState(false)

    const onShare = useCallback(async () => {
        setLoadingShare(true)
        await onShareProduct(data)
        setLoadingShare(false)
    }, [data])

    const onBuyNow = async () => {
        if (data?.inventory?.qty_available === 0) {
            showToast('error', 'Item is not available at this moment.')
            return
        }
        setLoadingBuyNow(true)
        const res = await addToCart(product_id, true)
        setLoadingBuyNow(false)
        if (res?.success) {
            showToast('success', 'Item Successfully added to cart')
            navigation.navigate('checkout', { isBuyNow: true })
        }
    }

    const onPressHeart = async () => {
        setLoadingSave(true)
        if (isWishListItem) {
            await deleteFromWishlist(product_id)
            logAnalyticsRemoveFromWishlist(data)
        } else {
            await addToWishlist(product_id);
            logAnalyticsAddToWishlist(data)
        }
        setLoadingSave(false)
    }

    return (
        <BlurView blurAmount={0} blurType='extraDark' style={styles.container}>
            {/* <View style={styles.container}> */}
            <View>
                <TouchableOpacity style={styles.menuButton} onPress={onPressHeart}>
                    {
                        loadingSave ?
                            <ActivityIndicator color={colors.white} animating size={'small'} />
                            :
                            <Image source={isWishListItem ? icons.heartfill : icons.heart2} style={[styles.menuIcon]} resizeMode='contain' tintColor={colors.white} />
                    }
                </TouchableOpacity>
                <Text style={[styles.label, styles.textShadow]}>SAVE</Text>
            </View>
            <View>
                <TouchableOpacity style={styles.menuButton} onPress={onShare} >
                    {
                        loadingShare ?
                            <ActivityIndicator color={colors.white} animating size={'small'} />
                            :
                            <Image source={icons.share} style={[styles.menuIcon]} resizeMode='contain' tintColor={colors.white} />
                    }
                </TouchableOpacity>
                <Text style={[styles.label, styles.textShadow]}>SHARE</Text>
            </View>
            <View>
                <TouchableOpacity style={[styles.menuButton, styles.buyButton]} onPress={onBuyNow} >
                    {
                        loadingBuyNow ?
                            <ActivityIndicator color={colors.white} animating size={'small'} />
                            :
                            <Image source={icons.bag} style={[styles.menuIcon]} resizeMode='contain' tintColor={colors.white} />
                    }
                </TouchableOpacity>
                <Text style={[styles.label, styles.textShadow]}>BUY NOW</Text>
            </View>
            {/* </View> */}
        </BlurView>
    )
}

export default memo(CTAButtons)

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: -(SCREEN_HEIGHT * 0.27),
        right: 0,
        paddingVertical: 10,
        paddingHorizontal: 10,
        gap: 25,
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: 'red'
    },
    textShadow: {
        textShadowColor: colors.black,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 1,
    },
    buyButton: {
        backgroundColor: colors.grey13
    },
    menuButton: {
        width: ms(35),
        height: ms(35),
        borderRadius: 20,
        borderWidth: 0.3,
        borderColor: colors.grey1,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        backgroundColor: colors.transparentBlack
    },
    menuIcon: {
        width: ms(15),
        height: ms(15),
        tintColor: colors.white,
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(10),
        color: colors.white,
        textAlign: 'center',
        marginTop: 4,
        letterSpacing: 0.5
    }
})