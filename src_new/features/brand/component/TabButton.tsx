import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'

interface TabButtonInterface {
    activeTab?: string
    onChangeTab?: (t: string) => void
}

const TabButton: FC<TabButtonInterface> = ({
    activeTab = 'home',
    onChangeTab
}) => {

    const onPressTab = useCallback((tab: string) => {
        onChangeTab?.(tab)
    }, [onChangeTab])

    return (
        <View style={styles.container}>
            <TouchableOpacity style={[styles.button, activeTab === 'home' && styles.activeButton]} onPress={() => onPressTab('home')}>
                <Text style={[styles.buttonLabel, activeTab === 'home' && styles.activeButtonLabel]}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, activeTab === 'product' && styles.activeButton]} onPress={() => onPressTab('product')}>
                <Text style={[styles.buttonLabel, activeTab === 'product' && styles.activeButtonLabel]}>Product</Text>
            </TouchableOpacity>
        </View>
    )
}

export default memo(TabButton)
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.grey14,
        alignSelf: 'center',
        marginVertical: ms(15),
        borderRadius: 100,
        overflow: 'hidden'
    },
    button: {
        height: ms(30),
        justifyContent: 'center',
        paddingHorizontal: ms(20),
    },
    activeButton: {
        backgroundColor: colors.black,
        borderRadius: 100,
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.black
    },
    activeButtonLabel: {
        color: colors.white
    }
})