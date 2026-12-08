import { View, Text, StyleSheet } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { getComboProducts } from '../productApi'
import { useRoute } from '@react-navigation/native'
import ComboProductCard from './ComboProductCard'
import ComboProductsBottomSheet from './ComboProductsBottomSheet'

const ComboProducts = () => {
    const route = useRoute<any>()
    const product_id = route?.params?.product_id

    const [products, setProducts] = useState([])
    const [openModal, setOpenModal] = useState(false)

    const getCombos = useCallback(async () => {
        const res = await getComboProducts(product_id)
        if (res?.success) {
            setProducts(res?.data?.data || [])
        }

    }, [product_id])

    useEffect(() => {
        getCombos()
    }, [getCombos])

    if (!products?.length) return null
    return (
        <View style={stlyes.container}>
            <View style={[stlyes.row, { marginBottom: 10 }]}>
                <Text style={stlyes.heading}>Frequently Bought Together</Text>
                <Text style={stlyes.buttonLabel} onPress={() => setOpenModal(true)}>View All</Text>
            </View>

            <ComboProductCard
                data={products[0]}
            />
            {
                openModal &&
                <ComboProductsBottomSheet
                    products={products}
                    onClose={() => setOpenModal(false)}
                />
            }
        </View>
    )
}

export default memo(ComboProducts)

const stlyes = StyleSheet.create({
    container: {
        marginTop: ms(20),
        borderWidth: 1,
        borderColor: colors.grey1,
        padding: 10,
        borderRadius: 10
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black,
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black,
    }
})