import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from 'react-native'
import React, { memo, useCallback, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { icons } from '../../../shared/constants/icons'
import CustomButton from '../../../shared/component/CustomButton'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { images } from '../../../shared/constants/images'
import AddUpiBottomSheet from './AddUpiBottomSheet'
import { setDeleteUpi, setPaymentMode } from '../paymentSlice'
import { showToast } from '../../../shared/utils/toastConfig'
import { useNavigation } from '@react-navigation/native'

const OtherUpiOptions = () => {

    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    const { savedUPIs } = useAppSelector(state => state.payment)
    const [isOpen, setIsOpen] = useState(false)
    const [openModal, setOpenModal] = useState(false)


    const deleteCard = useCallback((upi: string) => {
        dispatch(setDeleteUpi(upi))
        showToast("success", "UPI Deleted")
    }, [dispatch])

    const onPressCard = useCallback((data: any) => {
        dispatch(setPaymentMode({
            mode: 'vpa', data
        }))
        navigation.goBack()
    }, [dispatch, navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={[styles.card, { marginTop: 0, backgroundColor: colors.bgcolor }]} onPress={() => onPressCard(item)}>
                <View style={styles.rupeeIconContainer}>
                    <Text style={[styles.rupee]}>₹</Text>
                </View>
                <View style={styles.flex1}>
                    {
                        item?.name &&
                        <Text style={[styles.name]}>{item?.name}</Text>
                    }
                    <Text style={[!item?.name ? styles.name : styles.upi, { textTransform: 'none' }]}>{item?.upi}</Text>
                </View>
                <TouchableOpacity onPress={() => deleteCard(item?.upi)}>
                    <Image source={icons.delete} style={styles.delIcon} resizeMode='contain' />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }, [deleteCard, onPressCard])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const emptyList = useCallback(() => <Text style={styles.label}>No Saved UPIs.</Text>, [])


    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.card} onPress={() => setIsOpen(!isOpen)}>
                <View style={styles.row}>
                    <Image source={images.upiimage} resizeMode='contain' style={styles.image} />
                    <Text style={styles.label}>Pay by any UPI App</Text>
                </View>
                <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon, isOpen && { transform: [{ rotate: '90deg' }] }]} />
            </TouchableOpacity>
            {
                isOpen &&
                <View style={[styles.listContainer]}>
                    <Text style={styles.subHeading}>Saved UPIs: </Text>
                    <FlatList
                        data={savedUPIs}
                        keyExtractor={(_, i) => i + ''}
                        renderItem={renderItem}
                        ItemSeparatorComponent={separator}
                        ListEmptyComponent={emptyList}
                        style={{
                            marginTop: 10
                        }}
                    />
                    <CustomButton
                        label='+ Add New UPI Id'
                        labelStyle={styles.buttonLabel}
                        containerStyle={styles.button}
                        onPress={() => setOpenModal(true)}
                    />
                </View>
            }
            {
                openModal &&
                <AddUpiBottomSheet onClose={() => setOpenModal(false)} />
            }

        </View>
    )
}

export default memo(OtherUpiOptions)

const styles = StyleSheet.create({
    container: {
        // marginTop: ms(0)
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
        borderRadius: 8,
        paddingHorizontal: 15,
        marginTop: 10
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.black,
        marginLeft: 8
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
    name: {
        fontFamily: fonts.semiBold,
        fontSize: nf(11),
        color: colors.black,
        textTransform: 'uppercase',
        letterSpacing: 0.5
    },
    upi: {
        fontFamily: fonts.regular,
        fontSize: nf(9),
        color: colors.grey26,
        marginTop: 3,
        letterSpacing: 0.5
    },
    button: {
        height: ms(35),
        marginTop: 15,
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10)
    },
    rupeeIconContainer: {
        width: 28,
        height: 28,
        backgroundColor: colors.grey1,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    rupee: {
        fontFamily: fonts.bold,
        fontSize: nf(17),
        color: colors.white
    }
})