import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../../src/utils/variables'

interface LoginMenuBoxInterface {
    onChooseMenu?: (menu: number) => void
}

const LoginMenuBox: FC<LoginMenuBoxInterface> = ({
    onChooseMenu
}) => {

    const [activeIndex, setActiveIndex] = useState(1)

    const onPressMenu = useCallback((index: number) => {
        setActiveIndex(index)
        onChooseMenu?.(index)
    }, [onChooseMenu])

    return (
        <View style={styles.container}>
            <View style={styles.menuContainer}>
                <TouchableOpacity style={[styles.menu, activeIndex === 1 && styles.activeMenu]} onPress={() => onPressMenu(1)}>
                    <Text style={[styles.menuTitle, activeIndex === 1 && { fontFamily: fonts.bold, color: colors.black }]}>Mobile</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.menu, activeIndex === 2 && styles.activeMenu]} onPress={() => onPressMenu(2)}>
                    <Text style={[styles.menuTitle, activeIndex === 2 && { fontFamily: fonts.bold, color: colors.black }]}>Email</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default memo(LoginMenuBox)

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
    },
    menuContainer: {
        flexDirection: "row",
        height: 48,
        backgroundColor: colors.grey24,
        borderRadius: 8
    },
    menu: {
        flex: 1,
        margin: 5,
        borderRadius: 8,
        justifyContent: 'center'
    },
    activeMenu: {
        backgroundColor: colors.white,
    },
    menuTitle: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.grey26,
        textAlign: 'center'
    }
})