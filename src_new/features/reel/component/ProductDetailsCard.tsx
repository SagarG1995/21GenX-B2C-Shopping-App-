import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo } from 'react'
import { images } from '../../../shared/constants/images'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import RenderProductBadge from '../../../shared/component/RenderProductBadge'
import CacheImage from '../../../shared/component/CacheImage'
import { useNavigation } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { formatPrice } from '../../../shared/utils/formatPrice'
import LinearGradient from 'react-native-linear-gradient'

interface ProductDetailsCard {
    data?: Record<string, any>
}

const ProductDetailsCard: FC<ProductDetailsCard> = ({
    data
}) => {
    const navigation = useNavigation<any>()

    return (
        <ImageBackground source={images.reelcard} style={styles.container} resizeMode="stretch">
            {
                data?.badge &&
                <RenderProductBadge label={data?.badge} containerStyle={styles.badgeContainerStyle} />
            }
            <View style={styles.awardsContainer}>
                {
                    data?.awards?.map((item: any) =>
                        <View style={{ marginRight: 5 }} key={item?.award_name + '_PRCAWRD'}>
                            <CacheImage uri={item?.image} style={styles.awardLogo} resizeMode='cover' />
                        </View>
                    )
                }
            </View>
            <View style={styles.priceContainer}>
                <Text style={styles.listprice} adjustsFontSizeToFit numberOfLines={1}>
                    ₹{formatPrice(data?.inventory?.list_price) ?? formatPrice(data?.list_price)}{' '}
                </Text>
                {
                    (+data?.inventory?.discount_percent !== 0 && data?.inventory?.discount_percent !== null) &&
                    <Text style={[styles.mrp]} numberOfLines={1}>₹{formatPrice(data?.inventory?.max_retail_price)}</Text>
                }
            </View>
            <TouchableOpacity style={styles.descriptionContainer} onPress={() => navigation.navigate('productdetails', { product_id: data?.product_id ?? data?._id })}>
                <Text style={styles.description} numberOfLines={2}>
                    {
                        data?.product_details?.item_name ?? data?.item_name
                    }
                </Text>
                <Text style={styles.exploreLabel}>{'Explore >>'}</Text>
            </TouchableOpacity>
            {
                data?.campaign &&
                <LinearGradient colors={colors.campaignRibbon} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.campaignContainer}>
                    <Text numberOfLines={1} style={styles.campaignTitle}>{data?.campaign?.campaign_title}</Text>
                    <Text style={styles.campaignPrice}>  ₹{data?.campaign?.campaign_list_price}</Text>
                    <Text style={styles.campaignPrice}>  {data?.campaign?.discounted_discount_percent}% off</Text>
                </LinearGradient>
            }
        </ImageBackground>
    )
}

export default memo(ProductDetailsCard)

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: -50,
        width: '100%',
        height: (SCREEN_WIDTH / 3),
        zIndex: 9999,
        justifyContent: 'center',
        // backgroundColor: 'red'
    },
    badgeContainerStyle: {
        position: 'absolute',
        right: 10,
        top: -30,
        left: undefined,
        // alignSelf: 'flex-end'
    },
    awardsContainer: {
        position: 'absolute',
        zIndex: 99,
        width: '100%',
        top: -1,
        paddingVertical: 5,
        paddingLeft: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    awardLogo: {
        width: 25,
        height: 25,
        borderRadius: 25 / 2,
    },
    priceContainer: {
        position: 'absolute',
        right: 15,
        top: 15,
        // backgroundColor: 'red',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    listprice: {
        // width: 120,
        fontFamily: fonts.bold,
        fontSize: 13,
        color: colors.black,
        // textAlign: 'center',
    },
    mrp: {
        fontFamily: fonts.regular,
        fontSize: 11,
        color: colors.black,
        textDecorationLine: 'line-through',
        // textAlign: 'center',
    },
    descriptionContainer: {
        paddingHorizontal: 25,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        top: '50%',
        transform: [
            {
                translateY: -50
            }
        ],
        // backgroundColor: 'red'
    },
    description: {
        flex: 1,
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
    },
    exploreLabel: {
        color: colors.yellow1,
        fontFamily: fonts.bold,
        fontSize: 12
    },
    campaignContainer: {
        height: 20,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        top: 15,
        marginHorizontal: 15,
        borderRadius: 8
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