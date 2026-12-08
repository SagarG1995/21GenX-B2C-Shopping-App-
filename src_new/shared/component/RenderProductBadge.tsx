import { View, Text, StyleSheet, Image, StyleProp, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { fonts } from '../constants/fonts'
import { colors } from '../constants/colors'
import { icons } from '../constants/icons'

interface RenderProductBadgeInterface {
    label?: string
    containerStyle?: StyleProp<ViewStyle>
}

const RenderProductBadge: FC<RenderProductBadgeInterface> = ({
    label = '',
    containerStyle = null
}) => {


    const _badge = label.toLowerCase().replace(/\s+/g, '')

    const bgColor = _badge === 'justin' ?
        ['#D0EFFF', '#A1C4FD'] :
        _badge === 'award-winning' ?
            ['#FFF4D2', '#FFE8A3'] :
            _badge === 'hotdeal' ?
                ['#FFE1E1', '#FFBABA'] :
                _badge === 'bestseller' ?
                    ['#F6F9FC', '#DCEEFF'] :
                    _badge === 'mostloved' ?
                        ['#FFD6EC', '#FFE3F3'] :
                        _badge === 'trendingnow' ?
                            ['#D1FFF3', '#C1FCD3'] :
                            _badge === 'editor’spick' ?
                                ['#E1DFFF', '#D0C4FF'] :
                                ['#FFF4D2', '#FFE8A3']

    const icon = _badge === 'justin' ?
        icons.startdots :
        _badge === 'award-winning' ?
            icons.star :
            _badge === 'hotdeal' ?
                icons.flame :
                _badge === 'bestseller' ?
                    icons.startdots :
                    _badge === 'mostloved' ?
                        icons.heart2 :
                        _badge === 'trendingnow' ?
                            icons.flame :
                            _badge === 'editor’spick' ?
                                icons.flame :
                                icons.star

    return (
        <LinearGradient colors={bgColor} style={[styles.container, containerStyle]}>
            <View style={[styles.detailsRow]}>
                <Image source={icon} style={styles.icon} resizeMode="contain" tintColor={colors.black} />
                <Text style={styles.label} numberOfLines={1} >{label}</Text>
            </View>
        </LinearGradient>
    )
}

export default RenderProductBadge

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        zIndex: 1,
        top: 15,
        left: 10,
        alignSelf: 'flex-start',
        overflow: 'hidden',
        borderRadius: 100,
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 20,
        paddingHorizontal: 10,
    },
    label: {
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: 8,
        marginLeft: 4,
        flexShrink: 1
    },
    icon: {
        width: 10,
        height: 10,
    }
})
