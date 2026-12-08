import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { useAppSelector } from '../../../redux/store'
import CacheImage from '../../../shared/component/CacheImage'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio'
import { useNavigation } from '@react-navigation/native'

const UtilityMenu = () => {
    const navigation = useNavigation<any>()
    const { utilityMenu } = useAppSelector(s => s?.utility)
    const aspectRatio = useImageAspectRatio(utilityMenu?.[0]?.image) || 1

    if (!utilityMenu?.length) return null
    return (
        <View style={styles.listContainer}>
            {utilityMenu.map(item => (
                <TouchableOpacity style={[styles.menu]} key={item?._id} onPress={() => navigation.navigate('productlist', { utility_tag: item?.utility_tag, pageTitle: item?.utility_tag })}>
                    <CacheImage
                        uri={item?.image}
                        style={[styles.image, { aspectRatio }]}
                        resizeMode='contain'
                    />
                    <Text style={styles.title} numberOfLines={1}>{item?.utility_tag}</Text>
                </TouchableOpacity>
            ))}
        </View>
    )
}

export default memo(UtilityMenu)

const styles = StyleSheet.create({
    listContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
    },
    menu: {
        width: (SCREEN_WIDTH - 45) / 2,
        backgroundColor: colors.white,
        paddingBottom: 10,
        borderRadius: 8,
        overflow: 'hidden',
        marginTop: 15
    },
    image: {
        width: '100%',
        // height: (SCREEN_WIDTH - 45) / 2,

    },
    separator: {
        marginTop: 15
    },
    title: {
        color: colors.black,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        textAlign: 'center',
        marginTop: 5
    }
})