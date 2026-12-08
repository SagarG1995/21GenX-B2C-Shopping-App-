import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo } from 'react'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import CacheImage from '../../../shared/component/CacheImage'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useNavigation } from '@react-navigation/native'
import { icons } from '../../../shared/constants/icons'
import { setSelectedProducts } from '../historySlice'

interface ProductCardInterface {
    data?: Record<string, any>
    showCheckBox?: boolean
}
const ProductCard: FC<ProductCardInterface> = ({
    data,
    showCheckBox = false
}) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const { selectedProducts } = useAppSelector(state => state?.history)


    const onSelectProduct = () => {
        // let updatedSelectedIds;
        // if (selectedProducts.includes(data?._id)) {
        //     updatedSelectedIds = selectedProducts.filter(
        //         (selectedId: any) => selectedId !== data?._id,
        //     );
        // } else {
        //     updatedSelectedIds = [...selectedProducts, data?._id];
        // }
        dispatch(setSelectedProducts(data?._id))
    }

    if (!data) return null
    return (
        <TouchableOpacity style={[styles.productCard]} onPress={() => navigation.navigate("productdetails", { product_id: data?.product_id })}>
            {
                showCheckBox &&
                <TouchableOpacity style={styles.itemCheckboxContainer} onPress={onSelectProduct}>
                    <Image source={(selectedProducts.includes(data?._id)) ? icons.tickactive : icons.radioinactive} style={{ width: 17, height: 17 }} resizeMode='contain' />
                </TouchableOpacity>
            }
            <CacheImage
                uri={data?.main_img}
                style={styles.productImage}
                resizeMode='cover'
            />
            <View style={styles.details}>
                <Text style={styles.brand}>{data?.brand_name}</Text>
                <Text style={styles.subHeading} numberOfLines={2}>{data?.item_name}</Text>
                <Text style={[styles.brand, { fontSize: 10, marginTop: 5 }]}>₹{data?.list_price}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default memo(ProductCard)

const styles = StyleSheet.create({
    productCard: {
        width: (SCREEN_WIDTH - 60) / 3,
    },
    productImage: {
        width: '100%',
        height: 130,
        borderRadius: 18
    },
    itemCheckboxContainer: {
        position: 'absolute',
        zIndex: 999,
        right: 8,
        top: 8,
    },
    details: {
        paddingHorizontal: 5,
        marginTop: 8
    },
    brand: {
        fontFamily: fonts.semiBold,
        fontSize: 10,
        color: colors.black,
        textAlign: 'center'
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: 10,
        color: colors.black,
        textAlign: 'center',
        marginTop: 5
    }
})