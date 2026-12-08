import { View, Text, StyleSheet, FlatList } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import SwipableProductCard from './SwipableProductCard'

interface CartItemCardInterface {
    pindex: number
    data?: Record<string, any>
    isBuyNow?: boolean
}

const CartItemCard: FC<CartItemCardInterface> = ({
    pindex = 0,
    data,
    isBuyNow = false
}) => {

    const aspectRatio = useImageAspectRatio(data?.brand_logo_url) || 1



    const renderItem = useCallback(({ item, index }: any) => {
        return <SwipableProductCard data={item} isBuyNow={isBuyNow} autoSwipe={pindex === 0 && index === 0} />
    }, [isBuyNow, pindex])
    const separator = useCallback(() => <View style={styles.separator} />, [])
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={styles.imageContainer}>
                    <CacheImage
                        uri={data?.brand_logo_url}
                        resizeMode='contain'
                        style={[styles.image, { aspectRatio }]}
                    />
                </View>
                <View>
                    <Text style={styles.label}>{data?.brand_name}</Text>
                </View>
            </View>
            <FlatList
                data={data?.products}
                keyExtractor={(item) => item?.product_id}
                renderItem={renderItem}
                ItemSeparatorComponent={separator}
                style={{
                    marginTop: 8
                }}
            />
        </View>
    )
}

export default memo(CartItemCard)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        padding: ms(15),
        borderRadius: 8
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    label: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.black,
        marginLeft: 8
    },
    imageContainer: {
        width: ms(23),
        height: ms(23),
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.grey22,
        overflow: 'hidden'
    },
    image: {
        width: '100%',
        height: '100%'
    },
    separator: {
        marginTop: 10
    }
})