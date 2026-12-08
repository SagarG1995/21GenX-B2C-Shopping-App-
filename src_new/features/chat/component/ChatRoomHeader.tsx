
import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native'
import React, { FC, memo } from 'react'
import RootHeader from '../../../shared/component/RootHeader'
import { icons } from '../../../shared/constants/icons'
import { ms, nf } from '../../../shared/constants/scale'
import { useNavigation } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import CacheImage from '../../../shared/component/CacheImage'

interface ChatRoomHeader {
    brandLogo: string
    brandName?: string
    brandSlug?: string
}

const ChatRoomHeader: FC<ChatRoomHeader> = ({
    brandLogo,
    brandName,
    brandSlug
}) => {
    const navigation = useNavigation<any>()


    return (
        <RootHeader containerStyle={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Image source={icons.arrowleft} style={styles.backIcon} resizeMode='contain' />
            </TouchableOpacity>
            <CacheImage
                uri={brandLogo}
                style={styles.logo}
                resizeMode='cover'
            />
            <View style={[styles.flex1, { marginLeft: 10 }]} >
                <Text style={styles.heading}>{brandName}</Text>
                <Text style={styles.subHeading}>Discuss product & order support</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('individualbrand', { brand_slug: brandSlug })}>
                <Image source={icons.shop2} style={styles.icon} resizeMode="contain" />
            </TouchableOpacity>
        </RootHeader>
    )
}

export default memo(ChatRoomHeader)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 15
    },
    flex1: {
        flex: 1
    },
    logo: {
        width: 35,
        height: 35,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.grey1
    },
    backButton: {
        width: ms(40),
        height: ms(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        width: ms(25),
        height: ms(25)
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.black,
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
    },
    icon: {
        width: 20,
        height: 20
    }
})