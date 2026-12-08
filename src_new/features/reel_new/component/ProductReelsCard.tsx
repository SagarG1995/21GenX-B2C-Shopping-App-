
import { View, StyleSheet } from 'react-native'
import React, { FC, memo, useMemo } from 'react'
import { colors } from '../../../shared/constants/colors'
import Slider from './Slider'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import ProductDetailsCard from './ProductDetailsCard'
import CTAButtons from './CTAButtons'
import CacheImage from '../../../shared/component/CacheImage'

interface ProductReelsCardInterface {
    data?: any,
    containerStyle?: any
}

const ProductReelsCard: FC<ProductReelsCardInterface> = ({
    data = null,
    // containerStyle,
}) => {

    const insets = useSafeAreaInsets()

    const productImages = useMemo(() => {
        const productImgObj = data?.product_images;
        if (productImgObj) {
            return Object.entries(productImgObj)
                .filter(([key]) => key !== '_id')
                .map(([, image]) => ({
                    id: data?.product_id ?? data?._id,
                    image,
                }));
        }
        return [
            {
                id: data?.product_id ?? data?._id,
                image: data?.main_img ?? data?.product_image,
            },
        ];
    }, [
        data?.product_images,
        data?.product_id,
        data?._id,
        data?.main_img,
        data?.product_image,
    ]);



    return (
        <View style={[styles.container]}>
            <Slider
                data={productImages}
            />
            <View style={[styles.footerRow, { bottom: insets?.bottom + 10 }]}>
                <CTAButtons data={data} />
                {
                    data?.awards &&
                    <View style={styles.awardsContainer}>
                        {
                            data?.awards?.map((item: any) =>
                                <View style={{ marginRight: 5 }} key={item?.award_name + '_PRCAWRD'}>
                                    <CacheImage uri={item?.image} style={styles.awardLogo} resizeMode='cover' />
                                </View>
                            )
                        }
                    </View>
                }
                <ProductDetailsCard data={data} />
            </View>
        </View>
    )
}

export default memo(ProductReelsCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.transparentBlack,
    },
    footerRow: {
        position: 'absolute',
        zIndex: 99,
        bottom: 10,
        width: '100%',
        padding: 10,
    },
    awardsContainer: {
        position: 'absolute',
        zIndex: 99,
        width: '100%',
        top: 30,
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
})