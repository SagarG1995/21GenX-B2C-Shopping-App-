import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import HeadingSection from '../../../shared/cms/component/HeadingSection'
import CacheImage from '../../../shared/component/CacheImage'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { fonts } from '../../../shared/constants/fonts'
import { useNavigation } from '@react-navigation/native'


interface Trending {
    products?: any[]
}
const Trending: FC<Trending> = ({
    products = []
}) => {
    const navigation = useNavigation<any>()
    const aspectRatio = useImageAspectRatio(products?.[0]?.product_images?.main_img) || 1

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.product} onPress={() => navigation.navigate('productdetails', { product_id: item?._id })}>
                <CacheImage
                    uri={item?.product_images?.main_img}
                    style={[styles.prodImage, { aspectRatio }]}
                    resizeMode='contain'
                />
                <Text style={styles.itemName} numberOfLines={2}>
                    {
                        item?.item_name
                    }
                </Text>
            </TouchableOpacity>
        )
    }, [aspectRatio, navigation])

    if (!products?.length) return
    return (
        <View style={styles.container}>
            <HeadingSection
                heading='Unveiling the Latest'
                subHeading='New launch'
                headingStyle={styles.wText}
                subHeadingStyle={styles.wText}
                tintColor={colors.white}
                containerStyle={styles.mt_15}
            />
            <FlatList
                data={products}
                keyExtractor={(item) => item?._id}
                renderItem={renderItem}
                horizontal
                contentContainerStyle={{
                    flexGrow: 1,
                    gap: 15,
                    paddingHorizontal: 15
                }}
                style={styles.mt_15}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    )
}

export default memo(Trending)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.black,
        paddingVertical: ms(15),
        marginTop: ms(25)
    },
    mt_15: {
        marginTop: 15
    },
    mt_25: {
        marginTop: 25
    },
    wText: {
        color: colors.white
    },
    product: {
        width: SCREEN_WIDTH / 2.5,
    },
    prodImage: {
        width: '100%',
        borderRadius: 10
        // height: SCREEN_WIDTH / 2.5
    },
    itemName: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.white,
        textAlign: 'center',
        marginTop: 3
    }
})