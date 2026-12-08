
import { View, StyleSheet, TouchableOpacity, Image, Text } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import RootHeader from '../../../shared/component/RootHeader'
import { icons } from '../../../shared/constants/icons'
import { ms, nf } from '../../../shared/constants/scale'
import { useNavigation } from '@react-navigation/native'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { setShowAuthModal } from '../../auth/authSlice'

interface HeaderInterface {
    heading?: string,
    onPressEdit?: (show: boolean) => void
    onPressDelete?: (show: boolean) => void
}

const Header: FC<HeaderInterface> = ({
    heading = "History",
    onPressEdit,
    onPressDelete
}) => {

    const dispatch = useAppDispatch()
    const isLoggedin = useIsLoggedIn()
    const navigation = useNavigation<any>()
    const { wishlistIds } = useAppSelector(state => state.wishlist)
    const { cartProductIds } = useAppSelector(state => state.cart)

    const [activeEdit, setActiveEdit] = useState(false)

    const onEdit = useCallback(() => {
        if (activeEdit) {
            setActiveEdit(false)
            onPressDelete?.(false)
        } else {
            setActiveEdit(true)
            onPressEdit?.(true)
        }
    }, [activeEdit, onPressDelete, onPressEdit])

    return (
        <RootHeader containerStyle={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Image source={icons.arrowleft} style={styles.backIcon} resizeMode='contain' />
            </TouchableOpacity>
            <View style={styles.menuButton} />
            <View style={styles.menuButton} />
            <View style={styles.flex1} >
                <Text style={styles.heading}>
                    {heading}
                </Text>
            </View>
            {/* <TouchableOpacity style={styles.menuButton}>
                <Image source={icons.chatblack} style={styles.menuIcon} resizeMode='contain' />
            </TouchableOpacity> */}

            <TouchableOpacity style={styles.menuButton} onPress={() => navigation.navigate('checkout')}>
                <View>
                    {
                        cartProductIds && cartProductIds?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{cartProductIds?.length > 9 ? '9+' : cartProductIds?.length}</Text>
                        </View>
                    }
                    <Image source={icons.bag} style={styles.menuIcon} resizeMode='contain' />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuButton} onPress={() => isLoggedin ? navigation.navigate('wishlist') : dispatch(setShowAuthModal(true))}>
                <View>
                    {
                        wishlistIds && wishlistIds?.length > 0 &&
                        <View style={styles.counter}>
                            <Text style={styles.counterLabel}>{wishlistIds?.length > 9 ? '9+' : wishlistIds?.length}</Text>
                        </View>
                    }
                    <Image source={icons.heart2} style={styles.menuIcon} resizeMode='contain' />
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.menuButton, activeEdit && styles.deleteButton]} onPress={onEdit}>
                <Image source={activeEdit ? icons.delete : icons.penciledit} tintColor={activeEdit ? colors.white : colors.black} style={[styles.menuIcon, activeEdit && { tintColor: colors.white }]} resizeMode='contain' />
            </TouchableOpacity>
        </RootHeader>
    )
}

export default memo(Header)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 5
    },
    flex1: {
        flex: 1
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
        textAlign: 'center'
    },
    menuButton: {
        width: ms(40),
        height: ms(40),
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteButton: {
        width: ms(35),
        height: ms(35),
        backgroundColor: colors.red5,
        borderRadius: 100
    },
    menuIcon: {
        width: ms(20),
        height: ms(20)
    },
    counter: {
        position: 'absolute',
        backgroundColor: colors.black,
        width: 16,
        height: 16,
        right: -8,
        top: -8,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    counterLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.white
    }
})