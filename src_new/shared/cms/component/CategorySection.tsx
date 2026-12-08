/* eslint-disable react/no-unstable-nested-components */
import { View, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React, { FC, memo, useCallback, } from 'react'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { ms } from '../../constants/scale'
import { useNavigation } from '@react-navigation/native'
import CacheImage from '../../component/CacheImage'


interface CategorySectionInterface {
    data?: any,
    containerStyle?: any,
    onPressCategory?: (id: string) => void
}

const CategorySection: FC<CategorySectionInterface> = ({
    data = [],
    containerStyle,
    // onPressCategory
}) => {

    const navigation = useNavigation<any>()
    const bannerAspectRatio = useImageAspectRatio(data[0]?.image) || 1;


    const onPressCategory = useCallback((_data: any) => {
        navigation.navigate('category', { category_slug: _data?.slug })
    }, [navigation])


    const renderItem = useCallback(({ item, _index }: any) => {
        return (
            <TouchableOpacity style={[styles.grid1, { aspectRatio: bannerAspectRatio }]} onPress={() => onPressCategory(item)}>
                <CacheImage uri={item?.image} style={styles.image} resizeMode="contain" />
            </TouchableOpacity>
        )
    }, [bannerAspectRatio, onPressCategory])

    // if (data.length === 0) {
    //     return null
    // }
    return (
        <View style={[styles.container, containerStyle]}>
            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item, _index) => item?._id + ''}
                horizontal
                ItemSeparatorComponent={() => <View style={{ marginRight: 8 }} />}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    )
}

export default memo(CategorySection)

const styles = StyleSheet.create({
    container: {

    },
    row: {
        flexDirection: 'row'
    },
    grid1: {
        width: (SCREEN_WIDTH - ms(32)) / 5,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        overflow: 'hidden'
    },
    listContainer: {
        paddingHorizontal: ms(15)
    }

})
