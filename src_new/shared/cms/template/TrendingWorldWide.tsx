import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { SCREEN_WIDTH } from '../../../../src_new/shared/constants/dimensions'
import { useNavigation } from '@react-navigation/native'
import CacheImage from '../../component/CacheImage'
import HeadingSection from '../component/HeadingSection'
import { colors } from '../../constants/colors'
import { fonts } from '../../constants/fonts'
import { useAppSelector } from '../../../redux/store'

interface TrendingWorldWideInterface {
    sectionId?: string
}

const TrendingWorldWide: FC<TrendingWorldWideInterface> = ({
    sectionId = ''
}) => {

    const { cmsData } = useAppSelector(state => state?.home)
    const trendingWorldWide: any = cmsData?.[sectionId] || null

    const navigation = useNavigation<any>()


    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('productdetails', { product_id: item?._id })} >
                <CacheImage
                    uri={item?.product_images?.main_img}
                    resizeMode='cover'
                    style={styles.cardImage}
                />
                <View style={[styles.tagContainer]}>
                    <View style={styles.tag}>
                        <Text style={styles.tagLabel}>#{item?.country?.country_name}</Text>
                    </View>
                    <View style={[styles.tag]}>
                        <Text style={styles.tagLabel}>#{item?.parent_category?.category_name}</Text>
                    </View>
                </View>
                <Text style={styles.name} numberOfLines={2}>{item?.item_name}</Text>
            </TouchableOpacity>
        )
    }, [navigation])

    const separator = useCallback(() => {
        return (
            <View style={styles.separator} />
        )
    }, [])

    return (
        <View style={styles.container}>
            <HeadingSection
                subHeading={trendingWorldWide?.heading}
                subHeading2={trendingWorldWide?.subHeading}
            />

            <FlatList
                data={trendingWorldWide?.productList || []}
                keyExtractor={(item) => item?._id}
                renderItem={renderItem}
                horizontal
                ItemSeparatorComponent={separator}
                style={{
                    marginTop: 25
                }}
                contentContainerStyle={{
                    paddingHorizontal: 15
                }}
                showsHorizontalScrollIndicator={false}
                removeClippedSubviews
                initialNumToRender={4}
                maxToRenderPerBatch={4}
                windowSize={7}
            />

        </View>
    )
}

export default memo(TrendingWorldWide)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    separator: {
        marginRight: 10
    },
    card: {
        width: SCREEN_WIDTH / 2.5,
    },
    cardImage: {
        width: '100%',
        height: SCREEN_WIDTH / 2.5,
        borderRadius: 10,
        boxShadow: [
            {
                offsetX: 1,
                offsetY: 1,
                blurRadius: 5,
                spreadDistance: -4,
                color: colors.black,
            },
        ]
    },
    tagContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 9,
        gap: 8
    },
    tag: {
        backgroundColor: colors.blue5,
        borderRadius: 50,
        padding: 4
    },
    tagLabel: {
        fontFamily: fonts.semiBold,
        fontSize: 10,
        color: colors.blue1
    },
    name: {
        fontFamily: fonts.regular,
        fontSize: 11,
        color: colors.black,
        marginTop: 8
    }
})