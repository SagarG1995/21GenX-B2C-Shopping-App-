import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo } from 'react'
import RenderProductBadge from '../../../shared/component/RenderProductBadge'
import CacheImage from '../../../shared/component/CacheImage'
import { useNavigation } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { formatPrice } from '../../../shared/utils/formatPrice'
import LinearGradient from 'react-native-linear-gradient'
import { ms, nf } from '../../../shared/constants/scale'
import BlurView from '@sbaiahmed1/react-native-blur'
import CustomButton from '../../../shared/component/CustomButton'
import { icons } from '../../../shared/constants/icons'
import { addToCart } from '../../product/productApi'
import { logAnalyticsAddToCart } from '../../../shared/analytics/events'
import { showToast } from '../../../shared/utils/toastConfig'
import { useAppDispatch } from '../../../redux/store'
import { setNotifyRequestProductId, setShowProductNotifyModal } from '../../product/productSlice'

interface ProductDetailsCard {
    data?: Record<string, any>
}

const ProductDetailsCard: FC<ProductDetailsCard> = ({
    data
}) => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const isOutOfStock = data?.inventory?.qty_available === 0
    const product_id = data?.product_id ?? data?._id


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

    return (
        <BlurView blurAmount={20} blurType='extraDark' style={styles.container}>
            <View style={{ flex: 1, }}>
                <View style={[styles.row]}>
                    <CacheImage
                        uri={data?.brand?.brand_logo_url}
                        style={styles.brandLogo}
                        resizeMode='cover'
                    />
                    <TouchableOpacity onPress={() => navigation.navigate('individualbrand', { brand_slug: data?.brand?.slug })}>
                        <Text style={[styles.brandName]}>{data?.brand?.brand_name}</Text>
                    </TouchableOpacity>
                    {
                        data?.badge &&
                        <RenderProductBadge label={data?.badge} containerStyle={styles.badgeContainerStyle} />
                    }
                </View>
                <Text style={[styles.itemName,]} numberOfLines={2}>
                    {
                        data?.product_details?.item_name ?? data?.item_name
                    }
                </Text>
                {
                    data?.campaign &&
                    <LinearGradient colors={colors.campaignRibbon} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.campaignContainer}>
                        <Text numberOfLines={1} style={styles.campaignTitle}>{data?.campaign?.campaign_title}</Text>
                        <Text style={styles.campaignPrice}>  ₹{data?.campaign?.campaign_list_price}</Text>
                        <Text style={styles.campaignPrice}>  {data?.campaign?.discounted_discount_percent}% off</Text>
                    </LinearGradient>
                }
                <View style={[styles.mt_10]}>
                    {
                        isOutOfStock ?
                            <CustomButton
                                image={icons.bellwhite}
                                label='Notify Me'
                                containerStyle={styles.button}
                                onPress={onNotify}
                            />
                            :
                            <View style={styles.row}>
                                <CustomButton
                                    image={icons.bagwhite}
                                    label='Add To Cart'
                                    labelStyle={{ fontSize: 13, fontFamily: fonts.semiBold }}
                                    containerStyle={styles.button}
                                    imageStyle={{ width: 17, height: 17 }}
                                    onPress={onAddToCart}
                                />
                            </View>
                    }
                </View>
            </View>
            <View style={[styles.priceContainer]}>
                <Text style={[styles.listprice]}>
                    ₹{formatPrice(data?.inventory?.list_price) ?? formatPrice(data?.list_price)}{' '}
                </Text>
                {
                    (+data?.inventory?.discount_percent !== 0 && data?.inventory?.discount_percent !== null) &&
                    <Text style={[styles.mrp]} >₹{formatPrice(data?.inventory?.max_retail_price)}</Text>
                }
            </View>
        </BlurView>
    )
}

export default memo(ProductDetailsCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderColor: colors.grey1,
        padding: 10,
        borderRadius: 10,
        flexDirection: 'row',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    mt_10: {
        marginTop: 10
    },
    brandLogo: {
        width: ms(25),
        height: ms(25),
        borderRadius: 15,
        alignSelf: 'center',
    },
    brandName: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.white,
        marginLeft: 10,
        letterSpacing: 0.5
    },
    textShadow: {
        textShadowColor: colors.black,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 5,
    },
    itemName: {
        flexShrink: 1,
        fontFamily: fonts.medium,
        fontSize: nf(16),
        color: colors.white,
        marginTop: 10,
        letterSpacing: 0.5
    },
    priceContainer: {
        flexShrink: 1
    },
    listprice: {
        fontFamily: fonts.bold,
        fontSize: nf(15),
        color: colors.white,
        letterSpacing: 0.5,
        textAlign: 'right'
    },
    mrp: {
        fontFamily: fonts.regular,
        fontSize: nf(13),
        color: colors.white,
        textDecorationLine: 'line-through',
        letterSpacing: 0.5,
        textAlign: 'right',
        marginTop: 4
    },
    button: {
        height: 35,
        paddingHorizontal: 15,
    },
    labelButton: {
        backgroundColor: colors.grey13,
        height: 35,
        paddingHorizontal: 15,
        justifyContent: 'center',
        marginLeft: 10,
        borderRadius: 10
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.white
    },
    badgeContainerStyle: {
        position: undefined,
        top: 2,
    },
    campaignContainer: {
        height: 20,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        borderRadius: 8,
        marginTop: 10
    },
    campaignTitle: {
        fontFamily: fonts.bold,
        fontSize: 9,
        color: colors.black
    },
    campaignPrice: {
        fontFamily: fonts.medium,
        fontSize: 10,
        color: colors.black
    },
})