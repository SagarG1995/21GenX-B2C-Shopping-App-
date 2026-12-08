import { View, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native'
import React, { FC, memo, useCallback, } from 'react'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import HeadingSection from '../../../shared/cms/component/HeadingSection'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { useNavigation } from '@react-navigation/native'

interface GridSection {
    data?: Array<any>
}
const GridSection: FC<GridSection> = ({
    data = []
}) => {
    const navigation = useNavigation<any>()
    const aspectRatio = useImageAspectRatio(data?.[0]?.product_images?.main_img) || 1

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


    return (
        <View style={styles.listContainer}>
            <HeadingSection
                heading='Curated Lifestyle Essentials'
                subHeading='Luxury Living'
                headingStyle={styles.wText}
                subHeadingStyle={styles.wText}
                tintColor={colors.white}
            />
            <FlatList
                data={data}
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

export default memo(GridSection)

const styles = StyleSheet.create({
    listContainer: {
        backgroundColor: colors.black,
        paddingVertical: ms(15),
        marginTop: ms(25),
        marginBottom: ms(15)
    },
    mt_15: {
        marginTop: 15
    },
    wText: {
        color: colors.white
    },
    separator: {
        marginTop: 15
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