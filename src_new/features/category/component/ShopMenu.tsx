import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { useAppSelector } from '../../../redux/store'
import CacheImage from '../../../shared/component/CacheImage'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'

interface ShopMenu {
    selectedMenu?: string
    onPressMenu?: (menu: string) => void
}

const ShopMenu: FC<ShopMenu> = ({
    selectedMenu,
    onPressMenu
}) => {

    const { parentCategoryMenu } = useAppSelector(state => state?.category)

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity onPress={() => onPressMenu?.(item?.slug)}>
                <CacheImage
                    uri={item?.image}
                    style={[styles.image, selectedMenu === item?.slug && { transform: [{ scale: 1.5 }] }]}
                    resizeMode='contain'
                />
            </TouchableOpacity>
        )
    }, [selectedMenu, onPressMenu])

    return (
        <View style={styles.container}>
            <FlatList
                data={parentCategoryMenu}
                keyExtractor={i => i?._id}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                horizontal
                contentContainerStyle={styles.listConatiner}
            />
        </View>
    )
}

export default memo(ShopMenu)

const styles = StyleSheet.create({
    container: {
        // paddingHorizontal: 15
    },
    listConatiner: {
        paddingTop: 20,
        paddingVertical: 25,
    },
    image: {
        width: SCREEN_WIDTH * 0.2,
        height: 75,
        borderRadius: 10
    }
})