import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { useAppSelector } from '../../../redux/store'
import { getDeliverDate } from '../../address/addressApi'
import { useRoute } from '@react-navigation/native'
import DeliveryDetailsBottomSheet from './DeliveryDetailsBottomSheet'

const DeliveryDetailsSection = () => {

    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])
    const { pincodeAvailablility } = useAppSelector(state => state?.address)

    const [openDeliveryModal, setOpenDeliveryModal] = useState(false)


    const getDeliveryDateByPincode = useCallback(async () => {
        if (!productDetailsMeta?.seller_id) return
        await getDeliverDate(productDetailsMeta?.seller_id, product_id)
    }, [productDetailsMeta?.seller_id, product_id])

    useEffect(() => {
        getDeliveryDateByPincode()
    }, [getDeliveryDateByPincode])

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Delivery & Services</Text>
            <TouchableOpacity style={styles.pincodeContainer} onPress={() => setOpenDeliveryModal(true)}>
                <Image source={icons.location} style={styles.icon} resizeMode='contain' />
                <Text style={styles.pincode}>{pincodeAvailablility?.pincode || 'Check Pincode'}</Text>
                <Text style={styles.btnLabel}>Change</Text>
            </TouchableOpacity>

            <View style={styles.details}>
                <Image source={icons.greentick} style={styles.icon} resizeMode='contain' />
                <View style={styles.detailsContent}>
                    <View style={styles.row}>
                        <Image source={icons.box} style={styles.icon} resizeMode='contain' />
                        <Text style={[styles.text, styles.bold, { color: colors.grey13 }]}> STANDARD</Text>
                    </View>
                    <Text style={[styles.text, { marginTop: 5 }]}>Delivery By {pincodeAvailablility?.deliveryDate}</Text>
                </View>
            </View>
            {
                openDeliveryModal &&
                <DeliveryDetailsBottomSheet
                    productId={product_id}
                    onClose={() => setOpenDeliveryModal(false)}
                />
            }
        </View>
    )
}

export default memo(DeliveryDetailsSection)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 8
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    heading: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    pincodeContainer: {
        borderWidth: 1,
        borderColor: colors.grey1,
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        marginTop: 8,
        gap: 8
    },
    icon: {
        width: 15,
        height: 15
    },
    pincode: {
        flex: 1,
        fontFamily: fonts.regular,
        fontSize: nf(10),
        color: colors.black
    },
    btnLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.black,
        textDecorationLine: 'underline',
    },
    details: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.grey1,
        padding: 10,
        marginTop: 10,
        borderRadius: 8,
        backgroundColor: colors.grey43
    },
    detailsContent: {
        flex: 1,
        paddingLeft: 5
    },
    bold: {
        fontFamily: fonts.bold
    },
    text: {
        fontFamily: fonts.semiBold,
        fontSize: nf(9),
        color: colors.black,
    }
})