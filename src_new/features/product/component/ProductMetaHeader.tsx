import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo, useMemo, useState } from 'react'
import { useAppSelector } from '../../../redux/store'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import LinearGradient from 'react-native-linear-gradient'
import { images } from '../../../shared/constants/images'
import ProductDetailsMeta from './ProductDetailsMeta'
import ProductDescriptions from './ProductDescriptions'
import ProductVariations from './ProductVariations'
import RenderProductBadge from '../../../shared/component/RenderProductBadge'
import { useNavigation, useRoute } from '@react-navigation/native'
import ImageZoomModal from './ImageZoomModal'
import Slider from './Slider'
import ComboProducts from './ComboProducts'
import EmiCard from './EmiCard'

const ProductMetaHeader = () => {

    const navigation = useNavigation<any>()
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])

    const [openZoomModal, setOpenZoomModal] = useState(false)

    const media = useMemo(() => {
        const p_videos = productDetailsMeta?.product_video || null
        const p_images = productDetailsMeta?.product_images || []
        let arr = Object.keys(p_images)?.filter(i => i !== '_id').map(i => {
            return {
                type: 'image',
                uri: p_images[i],
            }
        })
        if (p_videos) {
            const videoItem = {
                type: 'video',
                uri: p_videos?.video,
                video_thumbnail: p_videos?.video_thumbnail
            };
            if (arr.length >= 1) {
                arr.splice(1, 0, videoItem); // insert at index 1
            } else {
                arr.push(videoItem); // if no images, just push
            }
        }
        return arr
    }, [productDetailsMeta?.product_images, productDetailsMeta?.product_video])

    const renderBatch = useMemo(() => {
        if (!productDetailsMeta?.badge || productDetailsMeta.badge.trim().length === 0) { return null }
        return <RenderProductBadge label={productDetailsMeta?.badge} />
    }, [productDetailsMeta?.badge])

    const onPressSliderImage = (_d: any) => {
        // console.log(d);
        setOpenZoomModal(true)
    }

    return (
        <View style={styles.container}>
            {
                renderBatch
            }
            <Slider
                height={380}
                data={media}
                resizeMode="cover"
                onPress={onPressSliderImage}
            />
            <View style={[styles.mh_15]}>
                <View style={[styles.row, styles.mt_10, { alignItems: 'flex-start' }]}>
                    <View style={[styles.flex1, { paddingRight: 5 }]}>
                        <TouchableOpacity style={{ paddingVertical: 3 }} onPress={() => navigation.navigate('individualbrand', { brand_slug: productDetailsMeta?.brand?.slug })}>
                            <Text style={styles.brandStoreLabel}>Visit {productDetailsMeta?.brand?.brand_name} store</Text>
                        </TouchableOpacity>
                        <Text style={[styles.productName, styles.mt_6]}>{productDetailsMeta?.item_name}</Text>
                    </View>
                    <View>
                        {
                            productDetailsMeta?.inventory?.list_price &&
                            <Text style={styles.listprice}>₹ {productDetailsMeta?.inventory?.list_price}</Text>
                        }
                        {
                            (productDetailsMeta?.inventory?.discount_percent !== 0 && productDetailsMeta?.inventory?.discount_percent !== null && productDetailsMeta?.inventory?.discount_percent !== undefined) &&
                            <Text style={styles.mrp}>MRP ₹{productDetailsMeta?.inventory?.max_retail_price || 0}</Text>
                        }
                        {
                            (productDetailsMeta?.inventory?.discount_percent !== 0 && productDetailsMeta?.inventory?.discount_percent !== null && productDetailsMeta?.inventory?.discount_percent !== undefined) &&
                            <Text style={styles.off}>{productDetailsMeta?.inventory?.discount_percent}% Off</Text>
                        }
                    </View>
                </View>
                {
                    productDetailsMeta?.campaign &&
                    <LinearGradient
                        colors={colors.campaignRibbon}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.campaignContainer}
                    >
                        <View style={styles.row}>
                            <Text
                                style={[styles.campaignTitle, { maxWidth: '50%' }]}
                                numberOfLines={1}
                            >
                                {productDetailsMeta?.campaign?.campaign_title}
                            </Text>
                            <Text
                                style={[styles.campaignPrice, { flexShrink: 0, marginLeft: 8 }]}
                                numberOfLines={1}
                            >
                                ₹{productDetailsMeta?.campaign?.campaign_list_price}
                            </Text>
                            <Text
                                style={[styles.campaignPrice, { flexShrink: 0, marginLeft: 8 }]}
                                numberOfLines={1}
                            >
                                {productDetailsMeta?.campaign?.discounted_discount_percent}% off
                            </Text>
                        </View>
                    </LinearGradient>
                }
                {
                    productDetailsMeta?.has_variations &&
                    <View style={[styles.mt_10]}>
                        <Image source={images.divider2} resizeMode='contain' style={{ width: '100%', alignSelf: 'center' }} />
                        <ProductVariations />
                    </View>
                }
                <Image source={images.divider2} resizeMode='contain' style={{ width: '100%', alignSelf: 'center' }} />
                <EmiCard />
                <ProductDetailsMeta />
                <ComboProducts />
                <ProductDescriptions />
            </View>
            {
                openZoomModal &&
                <ImageZoomModal data={media} onClose={() => setOpenZoomModal(false)} />
            }
        </View>
    )
}

export default memo(ProductMetaHeader)

const styles = StyleSheet.create({
    container: {

    },
    flex1: {
        flex: 1,
    },
    mh_15: {
        marginHorizontal: ms(15)
    },
    mt_6: {
        marginTop: ms(6)
    },
    mt_10: {
        marginTop: ms(10)
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    brandStoreLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.black
    },
    productName: {
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black
    },
    listprice: {
        fontFamily: fonts.bold,
        fontSize: 18,
        color: colors.black,
        textAlign: 'right'
    },
    mrp: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.grey10,
        marginTop: 4,
        textAlign: 'right',
        textDecorationLine: 'line-through',
        letterSpacing: 0.3
    },
    off: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.yellow1,
        marginTop: 4,
        textAlign: 'right',
    },
    campaignContainer: {
        marginTop: 10,
    },
    campaignTitle: {
        fontFamily: fonts.bold,
        fontSize: 10,
        color: colors.black
    },
    campaignPrice: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black,
        maxWidth: 80,
    },
})