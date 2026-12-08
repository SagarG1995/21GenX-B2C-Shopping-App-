import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { ms } from '../../../../src_new/shared/constants/scale'
import { SCREEN_WIDTH } from '../../../../src_new/shared/constants/dimensions'
import { useNavigation } from '@react-navigation/native'
import CacheImage from '../../../shared/component/CacheImage'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { colors } from '../../../shared/constants/colors'
import { useAppSelector } from '../../../redux/store'

interface BrandsRow {
    brands?: any[]
}

const BrandsRow: FC<BrandsRow> = ({

}) => {

    const { promotionFilterLists } = useAppSelector(s => s?.promotion)
    const brands = promotionFilterLists?.brand as any[] || [];
    const navigation = useNavigation<any>()
    const aspectRatio = useImageAspectRatio(brands?.[0]?.image) || 1

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.imageContainer} onPress={() => navigation.navigate('individualbrand', { brand_slug: item?.slug })} >
                <CacheImage
                    uri={item?.image}
                    style={[styles.image, { aspectRatio }]}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        )
    }, [aspectRatio, navigation])

    return (
        <View style={styles.container}>
            <FlatList
                data={brands || []}
                keyExtractor={(item, index) => item?._id || index + ''}
                renderItem={renderItem}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    gap: 15
                }}
            />
        </View>
    )
}

export default memo(BrandsRow)

const styles = StyleSheet.create({
    container: {
        // marginTop: ms(10),
        marginBottom: ms(20),
        alignItems: 'center',
    },
    imageContainer: {
        width: ms(SCREEN_WIDTH / 4) - 30,
        borderRadius: ms(10),
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.grey6,
        backgroundColor: colors.white
    },
    image: {
        width: '100%'
    },
})