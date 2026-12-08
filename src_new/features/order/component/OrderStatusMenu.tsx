import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import { orderfiltermenu } from '../variables'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'

interface OrderStatusMenuInterface {
    onFilterChange?: (data: any) => void,
    selectedFilterSlug?: string
}

const OrderStatusMenu: FC<OrderStatusMenuInterface> = ({
    onFilterChange,
    selectedFilterSlug = 'all'
}) => {

    const onPressMenu = (item: any) => {
        onFilterChange?.(item?.slug)
    }

    return (
        <View>
            <ScrollView contentContainerStyle={styles.container} horizontal showsHorizontalScrollIndicator={false}>
                {
                    orderfiltermenu.map((item, index) =>
                        <TouchableOpacity style={[styles.menu, selectedFilterSlug === item?.slug && styles.activeBtn]} onPress={() => onPressMenu(item)} key={index + '_om'}>
                            <Image source={item?.icon} style={index === 0 ? styles.shopicon : styles.icon} tintColor={selectedFilterSlug === item?.slug ? colors.white : colors.black} />
                            <Text style={[styles.btnLabel, selectedFilterSlug === item?.slug && styles.activeLabel]}>{item?.title}</Text>
                        </TouchableOpacity>
                    )
                }
            </ScrollView>
        </View>
    )
}

export default memo(OrderStatusMenu)

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 10
    },
    menu: {
        height: 35,
        borderRadius: 8,
        paddingHorizontal: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.grey22,
        marginRight: 10
    },
    shopicon: {
        width: 15,
        height: 15
    },
    icon: {
        width: 20,
        height: 20
    },
    btnLabel: {
        fontFamily: fonts.regular,
        fontSize: 12,
        marginLeft: 10,
        color: colors.black
    },
    activeBtn: {
        backgroundColor: colors.black
    },
    activeLabel: {
        color: colors.white
    }
})