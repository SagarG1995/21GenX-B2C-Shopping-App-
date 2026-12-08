import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo, useMemo } from 'react'
import CustomImage from './CustomImage'
import { DEVICE_WIDTH } from '../utils/variables'
import { ResizeMode } from '@d11/react-native-fast-image'

interface FlatListImageCarouselItemInterface {
    item?: any,
    index?: number,
    imageHeight?: number,
    itemContainerStyle?: any,
    resizeMode?: ResizeMode,
    onPress?: (data: any) => void
}

const FlatListImageCarouselItem: FC<FlatListImageCarouselItemInterface> = ({
    item,
    imageHeight = 275,
    itemContainerStyle,
    resizeMode = "stretch",
    onPress
}) => {
    const imageSource = useMemo(() => {
        return (
            item?.app_banner ??
            item?.img_url ??
            item?.brand_banner ??
            item?.image ??
            item?.mob_image_url ??
            'https://www.bigfootdigital.co.uk/wp-content/uploads/2020/07/image-optimisation-scaled.jpg'
        );
    }, [item]);

    const _onPress = useMemo(() => {
        return () => {
            if (onPress) onPress(item);
        };
    }, [onPress, item]);

    return (
        <TouchableOpacity activeOpacity={0.9} onPress={_onPress} style={[styles.container, itemContainerStyle]}>
            <CustomImage
                source={imageSource}
                imageStyle={
                    styles.image
                }
                resizeMode={resizeMode}
            />
        </TouchableOpacity>
    )
}

export default memo(FlatListImageCarouselItem)

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        width: DEVICE_WIDTH - 30,
        height: 275,
    },
    image: {
        width: '100%',
        height: '100%',
    }
})