import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, StyleProp, ViewStyle } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import CustomButton from '../../../shared/component/CustomButton'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import AddCardBottomSheet from './AddCardBottomSheet'
import { setDeleteCard, setPaymentMode } from '../paymentSlice'
import { showToast } from '../../../shared/utils/toastConfig'
import { StackActions, useNavigation } from '@react-navigation/native'

interface CardOptions {
    isEMI?: boolean
    expanded?: boolean
    containerStyle?: StyleProp<ViewStyle>
}

const CardOptions: FC<CardOptions> = ({
    isEMI = false,
    expanded = false,
    containerStyle
}) => {

    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    const { savedCards, paymentMode } = useAppSelector(state => state.payment)
    const [isOpen, setIsOpen] = useState(expanded)
    const [openModal, setOpenModal] = useState(false)

    const savedCardNumber = (paymentMode?.mode === 'emi') ? paymentMode?.data?.cardNumber : ''


    const deleteCard = useCallback((cardNumber: string) => {
        dispatch(setDeleteCard(cardNumber))
        showToast("success", "Card Deleted")
    }, [dispatch])

    const onPressCard = useCallback((data: any) => {
        if (isEMI) {
            dispatch(setPaymentMode({
                mode: 'emi', data
            }))
            navigation.dispatch(StackActions.popTo('checkout'))
        } else {
            dispatch(setPaymentMode({
                mode: 'card', data
            }))
            navigation.goBack()
        }

    }, [dispatch, isEMI, navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={[styles.card, { marginTop: 0, backgroundColor: colors.bgcolor }]} onPress={() => onPressCard(item)}>
                {
                    !isEMI ?
                        <Image source={icons.creditcard} style={styles.image} resizeMode='contain' />
                        :
                        isEMI ?
                            (savedCardNumber === item?.cardNumber) ?
                                <Image source={icons.tickactive} style={styles.activeCardIcon} resizeMode='contain' />
                                :
                                <Image source={icons.radioinactive} style={styles.activeCardIcon} resizeMode='contain' />
                            :
                            null
                }
                <View style={styles.flex1}>
                    <Text style={[styles.cardName]}>{item?.customerName}</Text>
                    <Text style={[styles.cardNumber]}>●●●● ●●●● ●●●● {item?.cardNumber?.substring(item?.cardNumber?.length - 4, item?.cardNumber?.length)}</Text>
                    <Text style={[styles.cardExpire]}>Expires On:  {item?.month}/{item?.year}</Text>
                </View>
                <TouchableOpacity onPress={() => deleteCard(item?.cardNumber)}>
                    <Image source={icons.delete} style={styles.delIcon} resizeMode='contain' />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }, [deleteCard, isEMI, onPressCard, savedCardNumber])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const emptyList = useCallback(() => <Text style={styles.label}>No Saved Cards Found.</Text>, [])

    return (
        <View style={[styles.container, containerStyle]}>
            <Text style={styles.heading}>
                {
                    isEMI ?
                        ''
                        :
                        'Other Payment Option'
                }
            </Text>
            <TouchableOpacity style={styles.card} disabled={isEMI} onPress={() => setIsOpen(!isOpen)}>
                <View style={styles.row}>
                    <Image source={icons.creditcard} resizeMode='contain' style={styles.image} />
                    <Text style={styles.label}>
                        {
                            isEMI ?
                                'Credit Card EMI'
                                :
                                'Credit / Debit Card'
                        }
                    </Text>
                </View>
                {
                    !isEMI &&
                    <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon, isOpen && { transform: [{ rotate: '90deg' }] }]} />
                }
            </TouchableOpacity>
            {
                isOpen &&
                <View style={[styles.listContainer]}>
                    <Text style={styles.subHeading}>Saved Cards: </Text>
                    <FlatList
                        data={savedCards}
                        keyExtractor={(_, i) => i + ''}
                        renderItem={renderItem}
                        ItemSeparatorComponent={separator}
                        ListEmptyComponent={emptyList}
                        style={{
                            marginTop: 10
                        }}
                    />
                    <CustomButton
                        label='+ Add New Card'
                        labelStyle={styles.buttonLabel}
                        containerStyle={styles.button}
                        onPress={() => setOpenModal(true)}
                    />
                </View>
            }

            {
                openModal &&
                <AddCardBottomSheet isEmi={isEMI} onClose={() => setOpenModal(false)} />
            }

        </View>
    )
}

export default memo(CardOptions)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(20),
        // backgroundColor: 'red'
    },
    heading: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.grey23
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    flex1: {
        flex: 1,
        marginLeft: 10
    },
    listContainer: {
        paddingBottom: 10,
        paddingHorizontal: 15,
        backgroundColor: colors.white,
        borderRadius: 8,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        backgroundColor: colors.white,
        paddingHorizontal: 15,
        marginTop: 10
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.black,
        marginLeft: 8
    },
    activeCardIcon: {
        width: ms(15),
        height: ms(15),
        alignSelf: 'flex-start'
    },
    icon: {
        width: ms(20),
        height: ms(20),
        transform: [{
            rotate: '270deg'
        }]
    },
    delIcon: {
        width: ms(20),
        height: ms(20),
    },
    image: {
        width: ms(25),
        height: ms(25)
    },
    subHeading: {
        fontFamily: fonts.medium,
        fontSize: nf(10),
        color: colors.grey23,
        marginTop: 10
    },
    separator: {
        marginTop: 8
    },
    cardName: {
        fontFamily: fonts.semiBold,
        fontSize: nf(11),
        color: colors.black,
        textTransform: 'uppercase'
    },
    cardNumber: {
        fontFamily: fonts.medium,
        fontSize: nf(11),
        color: colors.black2,
        marginTop: 3
    },
    cardExpire: {
        fontFamily: fonts.regular,
        fontSize: nf(9),
        color: colors.grey26,
        marginTop: 3,
        letterSpacing: 0.3
    },
    button: {
        height: ms(35),
        marginTop: 15,
        // backgroundColor: colors.blue3
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10)
    }
})