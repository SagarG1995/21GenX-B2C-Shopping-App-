import { View, Text, TouchableOpacity, Image, StyleSheet, Keyboard } from 'react-native'
import React, { FC, memo, useState } from 'react'
import CustomInput from '../../../shared/component/CustomInput'
import { icons } from '../../../shared/constants/icons'
import CustomButton from '../../../shared/component/CustomButton'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { applyGiftOptions } from '../cartApi'
import { removeEngraving, setEngraving } from '../cartSlice'
import { showToast } from '../../../shared/utils/toastConfig'

interface EngravingInterface {
    cartId: string
}

const Engraving: FC<EngravingInterface> = ({
    cartId = ''
}) => {

    const dispatch = useAppDispatch()
    const { engravingData } = useAppSelector((state) => state.cart)
    const engravingFound = engravingData?.hasOwnProperty(cartId)
    let engraving;
    if (engravingFound) {
        engraving = engravingData?.[cartId]
    }

    const [isChecked, setIsChecked] = useState(false)
    const [value, setValue] = useState(engraving?.text || '')


    const onApply = async () => {
        if (!value) {
            showToast('error', "Please Give Engraving Name.")
            return
        }
        const param = {
            cart_ids: [cartId],
            engraving: {
                is_selected: true,
                text: value
            }
        }
        const res = await applyGiftOptions(param)
        if (res?.success) {
            Keyboard.dismiss()
            dispatch(setEngraving({
                [cartId]: {
                    text: value,
                    is_selected: true
                }
            }))
            setIsChecked(false)
            showToast('success', "Engraving Added 😀")
        } else {
            showToast('error', res?.message)
        }
    }

    const onDelete = async () => {
        const param = {
            cart_ids: [cartId],
            engraving: {
                is_selected: false,
                text: ''
            }
        }

        const res = await applyGiftOptions(param)

        if (res?.success) {
            Keyboard.dismiss()
            dispatch(removeEngraving(cartId))
            setIsChecked(false)
            setValue('')
            showToast('success', "Engraving Deleted!")
        } else {
            showToast('error', res?.message)
        }
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={{ flexDirection: 'row' }} onPress={() => setIsChecked(!isChecked)}>
                {
                    engraving ?
                        <Image source={icons.gift} style={styles.icon} resizeMode='contain' />
                        :
                        <Image source={isChecked ? icons.checkboxactive : icons.checkboxinactive} style={{ width: 20, height: 20 }} resizeMode='contain' />
                }

                <View style={[styles.flex1]}>
                    <Text style={styles.label}>
                        {
                            engraving ?
                                'Engraving Added!'
                                :
                                'Free Personal Engraving'
                        }
                    </Text>
                    <Text style={styles.subLabel}>
                        {
                            engraving ?
                                engraving?.text
                                :
                                'Customize with your name'
                        }
                    </Text>
                </View>
                {
                    engraving &&
                    <View style={[styles.row, { gap: 10 }]}>
                        <TouchableOpacity style={styles.iconButton} onPress={() => setIsChecked(!isChecked)}>
                            {
                                isChecked ?
                                    <Text style={styles.cancelLabel}>⛌</Text>
                                    :
                                    <Image source={icons.penciledit} resizeMode='contain' style={styles.icon} />
                            }
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton} onPress={onDelete} >
                            <Image source={icons.delete} resizeMode='contain' style={styles.icon} />
                        </TouchableOpacity>
                    </View>
                }
            </TouchableOpacity>
            {
                (isChecked) &&
                <View style={[styles.row, { marginTop: 6 }]}>
                    <CustomInput
                        value={value}
                        onChangeText={setValue}
                        placeholder='Enter your name'
                        showCounter
                        inputContainer={{
                            backgroundColor: colors.white,
                            height: 35
                        }}
                        containerStyle={{
                            flex: 1,
                        }}
                    />
                    <CustomButton
                        label='✓'
                        onPress={onApply}
                        labelStyle={{
                            fontSize: 16,
                            color: colors.white
                        }}
                        containerStyle={{
                            width: 40,
                            height: 35,
                            marginLeft: 10
                        }}
                    />
                </View>
            }
        </View>
    )
}

export default memo(Engraving)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.blue8,
        // paddingTop: 10,
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderLeftWidth: 3,
        borderLeftColor: colors.blue9
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    flex1: {
        flex: 1,
        paddingLeft: 8
    },
    label: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.blue9
    },
    subLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black,
        marginTop: 3
    },
    icon: {
        width: 15,
        height: 15
    },
    cancelLabel: {
        fontSize: nf(14),
        color: colors.black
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