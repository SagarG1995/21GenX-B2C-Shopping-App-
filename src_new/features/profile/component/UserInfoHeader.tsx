import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React, { memo, useState } from 'react'
import CacheImage from '../../../shared/component/CacheImage'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import CustomButton from '../../../shared/component/CustomButton'
import { setShowAuthModal } from '../../auth/authSlice'
import { images } from '../../../shared/constants/images'
import { useNavigation } from '@react-navigation/native'
import FullScreenImageViewer from './FullScreenImageViewer'

const UserInfoHeader = () => {

    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()
    const { me } = useAppSelector(s => s?.profile)
    const isLoggedIn = useIsLoggedIn()

    const [openImageViewer, setOpenImageViewer] = useState(false)

    // console.log(me);


    if (!isLoggedIn) {
        return (
            <View style={styles.container}>
                <View style={[styles.row]}>
                    <Image source={images.emptydp} style={styles.image} resizeMode='contain' />
                    <View style={[styles.flex1, { paddingLeft: 5 }]}>
                        <Text style={styles.welcome1}>Welcome!</Text>
                        <Text style={styles.text}>Sign in to access your profile, orders, wishlist, rewards and personalized recommendations.</Text>
                    </View>
                </View>
                <CustomButton
                    label='Login/Signup'
                    labelStyle={{
                        fontSize: 12
                    }}
                    containerStyle={{
                        // width: '50%',
                        height: 35,
                        marginTop: 15
                    }}
                    onPress={() => dispatch(setShowAuthModal(true))}
                />
            </View>
        )
    }
    return (
        <View style={[styles.container, styles.row]}>
            {
                me?.avatar ?
                    <TouchableOpacity onPress={() => setOpenImageViewer(true)}>
                        <CacheImage uri={me?.avatar} style={[styles.image]} resizeMode='cover' />
                    </TouchableOpacity>
                    :
                    <Image source={images.emptydp} style={[styles.image]} resizeMode='cover' />
            }
            <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={styles.welcome}>Welcome!</Text>
                {
                    me?.name &&
                    <Text style={[styles.name, styles.mt_3]}>{me?.name ?? "Your Name"}</Text>
                }
                {
                    me?.email &&
                    <Text style={[styles.mail]}>{me?.email ?? '----'}</Text>
                }
            </View>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("editprofile")}>
                <Image source={icons.penciledit} style={styles.icon} resizeMode='contain' />
            </TouchableOpacity>
            {
                openImageViewer &&
                <FullScreenImageViewer uri={me?.avatar} onClose={() => setOpenImageViewer(false)} />
            }
        </View>
    )
}

export default memo(UserInfoHeader)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 8
    },
    flex1: {
        flex: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 60 / 2,
    },
    mt_3: {
        marginTop: 3
    },
    name: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.black
    },
    text: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
        marginTop: 6
    },
    welcome1: {
        fontFamily: fonts.semiBold,
        fontSize: 14,
        color: colors.black
    },
    welcome: {
        fontFamily: fonts.semiBold,
        fontSize: 10,
        color: colors.black
    },
    mail: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black,
        marginTop: 8
    },
    icon: {
        width: 25,
        height: 25
    },
    button: {
        padding: 10
    }
})