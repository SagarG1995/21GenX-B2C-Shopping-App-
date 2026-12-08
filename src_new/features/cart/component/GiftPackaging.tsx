import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { memo, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import CustomButton from '../../../shared/component/CustomButton'
import GiftPackagingBottomSheet from './GiftPackagingBottomSheet'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { applyGiftOptions } from '../cartApi'
import { showToast } from '../../../shared/utils/toastConfig'
import { setGiftPackagingData } from '../cartSlice'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'

const GiftPackaging = () => {

    const isLoggedIn = useIsLoggedIn()
    const dispatch = useAppDispatch()
    const { giftPackagingData, cartItems, cartMetaData } = useAppSelector(state => state?.cart)
    const [openModal, setOpenModal] = useState(false)


    const onDeleteGiftOption = async () => {

        const cartIds = cartItems?.flatMap(item => item?.products?.map((itm: { cart_id: any }) => itm?.cart_id))
        const param = {
            cart_ids: cartIds,
            gift_packaging: {
                is_selected: true,
                recipient_name: '',
                sender_name: '',
                message: ''
            }
        }
        const res = await applyGiftOptions(param)
        if (res?.success) {
            showToast('success', "Gif Options Deleted!")
            dispatch(setGiftPackagingData(null))
        } else {
            showToast('error', res?.message)
        }
    }

    if (!cartMetaData?.is_gift_wrap_available || !isLoggedIn) return null
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Make It Special</Text>
            <View style={styles.card}>
                <Image source={icons.gift} resizeMode='contain' style={styles.icon} />
                <View style={styles.flex1}>
                    <Text style={styles.text}>
                        {
                            giftPackagingData ?
                                'Yay! Gift Packaging applied'
                                :
                                'Gift Packaging'
                        }
                    </Text>
                    <Text style={styles.text2} numberOfLines={2}>
                        {
                            !giftPackagingData ?
                                'Premium gift wrap with 21GenX box'
                                :
                                'Your order will be gift packaged with your personalized message'
                        }
                    </Text>
                </View>
                {
                    giftPackagingData ?
                        <View style={[styles.row, { gap: 10 }]}>
                            <TouchableOpacity style={styles.iconButton} onPress={() => setOpenModal(true)}>
                                <Image source={icons.penciledit} resizeMode='contain' style={styles.icon} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.iconButton} onPress={onDeleteGiftOption}>
                                <Image source={icons.delete} resizeMode='contain' style={styles.icon} />
                            </TouchableOpacity>
                        </View>
                        :
                        <CustomButton
                            label='ADD'
                            labelStyle={styles.buttonLabel}
                            containerStyle={styles.button}
                            onPress={() => setOpenModal(true)}
                        />
                }

            </View>
            {
                openModal &&
                <GiftPackagingBottomSheet onClose={() => setOpenModal(false)} />
            }
        </View>
    )
}

export default memo(GiftPackaging)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(30)
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    flex1: {
        flex: 1,
        paddingLeft: 10
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black
    },
    card: {
        padding: ms(15),
        backgroundColor: colors.white,
        marginTop: 8,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center'
    },
    icon: {
        width: ms(15),
        height: ms(15)
    },
    text: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black
    },
    text2: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
        marginTop: 3
    },
    button: {
        width: '25%',
        height: 30,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.black,
        borderRadius: 5
    },
    buttonLabel: {
        fontFamily: fonts.medium,
        color: colors.black,
        fontSize: nf(10)
    },
    iconButton: {
        width: 35,
        height: 35,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.grey43,
        borderWidth: 1,
        borderColor: colors.white,
        boxShadow: [
            {
                offsetX: 1,
                offsetY: 1,
                blurRadius: 8,
                spreadDistance: -2,
                color: colors.grey1,
            },
        ],
    }
})