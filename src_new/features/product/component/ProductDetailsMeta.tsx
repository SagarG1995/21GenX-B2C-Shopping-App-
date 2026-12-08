import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import React, { memo, useState } from 'react'
// import { useAppSelector } from '../../../redux/store'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useRoute } from '@react-navigation/native'
import { useAppSelector } from '../../../redux/store'
import SpecificationBottomSheet from './SpecificationBottomSheet'
import { getProductSpecification } from '../productApi'
import { showToast } from '../../../shared/utils/toastConfig'
import DeliveryDetailsSection from './DeliveryDetailsSection'

const ProductDetailsMeta = () => {

    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])

    const [openModal, setOpenModal] = useState(false)
    const [modalType, setModalType] = useState('')
    const [modalData, setModalData] = useState<any>(null)
    const [loading, setLoading] = useState(false)

    const getSpecification = async () => {
        setLoading(true)
        const res = await getProductSpecification(product_id, productDetailsMeta?.child_category_id)
        setLoading(false)
        if (res?.success) {
            setModalData(res?.data?.spacefication_list || [])
            setModalType('specification')
            setOpenModal(true)
        } else {
            showToast('error', res?.message)
        }
    }

    const onPressReturnPolicy = () => {
        setModalType('return')
        setOpenModal(true)
    }

    return (
        <View style={styles.container}>
            <DeliveryDetailsSection />
            <TouchableOpacity style={styles.button} onPress={getSpecification}>
                <View style={styles.row}>
                    <Image source={icons.task} resizeMode='contain' style={styles.icon} />
                    <Text style={[styles.label]}>Specification</Text>
                </View>
                {
                    loading ?
                        <ActivityIndicator color={colors.black} animating />
                        :
                        <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon, styles.arrowIcon]} />
                }
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={onPressReturnPolicy}>
                <View style={styles.row}>
                    <Image source={icons.receiptrefund} resizeMode='contain' style={styles.icon} />
                    <Text style={[styles.label]}>Return & Replacement Policy</Text>
                </View>
                <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon, styles.arrowIcon]} />
            </TouchableOpacity>
            <View style={[styles.row, styles.mt_10]}>
                <View style={styles.flex1}>
                    <View style={[styles.row]}>
                        <Image source={icons.returnupforward} resizeMode='contain' style={styles.icon} />
                        <Text style={[styles.label]}>Easy Return</Text>
                    </View>
                    <View style={[styles.row, styles.mt_10]}>
                        <Image source={icons.award} resizeMode='contain' style={styles.icon} />
                        <Text style={[styles.label]}>Brand Warranty</Text>
                    </View>
                </View>
                <View style={styles.flex1}>
                    <View style={[styles.row]}>
                        <Image source={icons.box} resizeMode='contain' style={styles.icon} />
                        <Text style={[styles.label]}>Premium Packaging</Text>
                    </View>
                    <View style={[styles.row, styles.mt_10]}>
                        <Image source={icons.tag} resizeMode='contain' style={styles.icon} />
                        <Text style={[styles.label]}>Exclusive Brands</Text>
                    </View>
                </View>
            </View>
            {
                openModal &&
                <SpecificationBottomSheet
                    modalData={modalData}
                    modalType={modalType}
                    onClose={() => setOpenModal(false)}
                />
            }
        </View>
    )
}

export default memo(ProductDetailsMeta)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(10)
    },
    mt_10: {
        marginTop: ms(10)
    },
    flex1: {
        flex: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: ms(8),
    },
    icon: {
        width: ms(15),
        height: ms(15)
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(10),
        color: colors.black,
        marginLeft: 4
    },
    arrowIcon: {
        transform: [{
            rotate: '180deg'
        }]
    }
})