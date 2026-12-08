import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import CacheImage from '../../../shared/component/CacheImage'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import HeadingSection from '../../../shared/cms/component/HeadingSection'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { useNavigation } from '@react-navigation/native'

interface DynamicGridSection {
    data?: Record<string, any>
}

const DynamicGridSection: FC<DynamicGridSection> = ({
    data = {}
}) => {
    const navigation = useNavigation<any>()
    const banner = data?.banner
    const aspectRatio = useImageAspectRatio(banner) || 1




    const onPressCategory = useCallback((e: any) => {
        navigation.navigate('productlist', {
            pageTitle: e?.category_name,
            child_category_slug: e?.category_slug,
            sub_category_slug: ''
        })
    }, [navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.catImageContainer} onPress={() => onPressCategory(item)}>
                <CacheImage
                    uri={item?.category_img}
                    style={styles.catImage}
                    resizeMode='cover'
                />
                <Text style={styles.catLabel} numberOfLines={1}>{item?.category_name}</Text>
            </TouchableOpacity>
        )
    }, [onPressCategory])

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.bannerImageContainer} >
                <CacheImage
                    uri={data?.banner}
                    style={[styles.bannerImage, { aspectRatio: aspectRatio }]}
                    resizeMode="contain"
                />
            </TouchableOpacity>
            <HeadingSection
                subHeading={data?.category_name}
                containerStyle={styles.mt_5}
                dividerStyle={styles.mt_5}
            />
            <FlatList
                data={data?.childCategories}
                keyExtractor={(item) => item?._id + ''}
                renderItem={renderItem}
                horizontal
                style={styles.mt_15}
                contentContainerStyle={styles.listContainer}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    )
}

export default memo(DynamicGridSection)


const styles = StyleSheet.create({
    container: {

    },
    mt_5: {
        marginTop: 5,
    },
    mt_15: {
        marginTop: 15,
    },
    bannerImageContainer: {
        width: SCREEN_WIDTH - 30,
        minHeight: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bannerImage: {
        width: '100%',
        borderRadius: 10,
    },
    listContainer: {
        flexGrow: 1,
        gap: 10
    },
    catImageContainer: {
        width: (SCREEN_WIDTH - 60) / 2.5,
    },
    catImage: {
        width: '100%',
        height: (SCREEN_WIDTH - 30) / 4,
        borderRadius: 10
    },
    catLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        textAlign: 'center',
        marginTop: 4
    },


})