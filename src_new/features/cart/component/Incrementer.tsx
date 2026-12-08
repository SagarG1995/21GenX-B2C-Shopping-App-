import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { changeQty, deleteCartProduct } from '../cartApi'

interface IncrementerInterface {
    cartId: string
    quantity?: number
    isBuyNow?: boolean
    productId: string
}

const Incrementer: FC<IncrementerInterface> = ({
    cartId,
    quantity = 1,
    productId,
    isBuyNow = false
}) => {


    const onChange = async (qty: number) => {
        const value = quantity + qty
        if (value === 0) {
            const param = {
                cartIds: [cartId]
            }
            await deleteCartProduct(param, productId, isBuyNow)
            return
        }
        const param = {
            order_qty: value
        }
        await changeQty(param, cartId, isBuyNow)
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={() => onChange(-1)}>
                <Image source={icons.minus} resizeMode='contain' style={styles.icon} />
            </TouchableOpacity>
            <Text style={styles.label}>{quantity}</Text>
            <TouchableOpacity style={styles.button} onPress={() => onChange(+1)}>
                <Image source={icons.plus} resizeMode='contain' style={styles.icon} />
            </TouchableOpacity>
        </View>
    )
}

export default memo(Incrementer)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 5
    },
    button: {
        width: 23,
        height: 23,
        borderWidth: 1,
        borderRadius: 5,
        borderColor: colors.grey25,
        justifyContent: 'center',
        alignItems: 'center'
    },
    icon: {
        width: 18,
        height: 18
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.black,
    }
})