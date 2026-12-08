import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { icons } from '../../../shared/constants/icons'
import { useAppSelector } from '../../../redux/store'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { useRoute } from '@react-navigation/native'

interface ProductDescriptionsInerface {

}

const ProductDescriptions: FC<ProductDescriptionsInerface> = ({

}) => {
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])
    const [toogle, setToggle] = useState(false)

    const description = productDetailsMeta?.bullet_points

    if (description === undefined || !description.length) {
        return null
    }
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Description</Text>
            <View style={{ maxHeight: toogle ? undefined : 90, overflow: 'hidden' }}>
                {
                    description?.map((item: any, index: number) =>
                        <View style={styles.labelContainer} key={index + "_pdesc"}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.label}>{item}</Text>
                        </View>
                    )
                }
            </View>
            <TouchableOpacity style={styles.button} onPress={() => setToggle(!toogle)}>
                <Text style={styles.buttonLabel}>View {toogle ? "Less" : "More"}  </Text>
                <Image
                    source={icons.arrowleft}
                    style={[styles.downArrow, toogle && styles.upArrow]}
                />
            </TouchableOpacity>
        </View>
    )
}

export default memo(ProductDescriptions)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(20),
    },
    heading: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    labelContainer: {
        flexDirection: 'row',
        marginTop: ms(10)
    },
    bullet: {
        color: colors.black
    },
    label: {
        flexShrink: 1,
        fontFamily: fonts.medium,
        fontSize: nf(10),
        color: colors.black,
        marginLeft: ms(10)
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        height: ms(24),
        alignSelf: 'center',
        marginTop: ms(16),
    },
    buttonLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(14),
        color: colors.black
    },
    downArrow: {
        width: ms(17),
        height: ms(17),
        transform: [{
            rotate: '-90deg'
        }]
    },
    upArrow: {
        transform: [{
            rotate: '90deg'
        }]
    }
})