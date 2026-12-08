
import { View, StyleSheet } from 'react-native'
import React, { FC, memo, useEffect, useMemo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Slider from './Slider'
import ProductDetailsCard from './ProductDetailsCard'
import ReelsCardFooter from './ReelsCardFooter'
import FastImage from '@d11/react-native-fast-image'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { runOnJS } from 'react-native-worklets'

interface ProductReelsCardInterface {
    data?: any,
    containerStyle?: any
}

const BLACK_IMAGE = 'https://img.freepik.com/free-vector/white-blurred-background_1034-249.jpg'
const AnimatedFastImage = Animated.createAnimatedComponent(FastImage);

const ProductReelsCard: FC<ProductReelsCardInterface> = ({
    data = null,
    // containerStyle,
}) => {

    const opacity = useSharedValue(1)
    const [bgImageSrc, setBgImgSrc] = useState(BLACK_IMAGE)
    // const [activeIndex, setActiveIndex] = useState(0)



    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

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

    useEffect(() => {
        if (productImages?.length) {
            setBgImgSrc(productImages[0].image);
        }
    }, [productImages]);

    const handleActiveIndexChange = (index: number) => {
        const nextUri = productImages?.[index]?.image ?? BLACK_IMAGE;

        if (nextUri === bgImageSrc) return;

        opacity.value = withTiming(0, { duration: 200 }, (finished) => {
            'worklet';
            if (finished) {
                runOnJS(setBgImgSrc)(nextUri);
                opacity.value = 0;
                opacity.value = withTiming(1, { duration: 200 });
            }
        });
    };


    return (
        <View style={[styles.container]}>
            <View style={{ height: '80%' }}>
                <AnimatedFastImage
                    source={{ uri: bgImageSrc, priority: 'high', cache: 'immutable' }}
                    style={[
                        styles.bgImage,
                        StyleSheet.absoluteFill,
                        animatedStyle,
                    ]}
                    resizeMode="cover"
                    blurRadius={20}
                />
                <Slider
                    height={400}
                    data={productImages}
                    resizeMode="cover"
                    onActiveIndexChange={handleActiveIndexChange}
                    containerStyle={{
                        marginTop: '50%',
                        transform: [
                            {
                                translateY: -50
                            }
                        ]
                    }}
                />
                <ProductDetailsCard data={data} />
            </View>
            <View style={{ height: '20%', }}>
                <ReelsCardFooter data={data} />
            </View>
        </View>
    )
}

export default memo(ProductReelsCard)

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.white,
        overflow: 'hidden'
    },
    bgImage: {
        width: '100%',
        height: '100%',
    }
})