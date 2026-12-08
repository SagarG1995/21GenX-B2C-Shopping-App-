import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useState } from 'react'
import { useAppSelector } from '../../../redux/store'
import { getVariations, getVariationsWiseProduct } from '../productApi'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CacheImage from '../../../shared/component/CacheImage'
import { showToast } from '../../../shared/utils/toastConfig'
import { useRoute } from '@react-navigation/native'

interface ProductVariationsInterface {

}

const ProductVariations: FC<ProductVariationsInterface> = ({

}) => {
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])

    const variationGroupId = productDetailsMeta?.variation_group_id
    const selectedV1Name = productDetailsMeta?.variation_value1
    const selectedV2Name = productDetailsMeta?.variation_value2

    const [variation1, setVariation1] = useState([])
    const [variationName1, setVariationName1] = useState('')
    const [variation2, setVariation2] = useState([])
    const [variationName2, setVariationName2] = useState('')
    const [loading, setLoading] = useState(false)


    const getProductVariation = useCallback(async () => {
        setLoading(true)
        const res = await getVariations(variationGroupId, product_id)
        setLoading(false)

        if (res?.success) {
            const data = res?.data?.response
            if (data?.variation_value1 && data?.variation_value1?.length > 0) {
                setVariationName1(data?.variation_name1)
                setVariation1(data?.variation_value1)
            } else {
                setVariationName1('')
                setVariation1([])
            }
            if (data?.variation_value2 && data?.variation_value2?.length > 0) {
                setVariationName2(data?.variation_name2)
                setVariation2(data?.variation_value2)
            } else {
                setVariationName2('')
                setVariation2([])
            }
        }
    }, [product_id, variationGroupId])

    useEffect(() => {
        getProductVariation()
    }, [getProductVariation])


    const getVariationWiseProduct = useCallback(async (data: any) => {
        const param = {
            variation1: data?.v1,
            variation2: data?.v2,
            variation_group_id: productDetailsMeta?.variation_group_id,
            variation_value1: data?.v1name ?? '',
            variation_value2: data?.v2name ?? ''
        }
        const res = await getVariationsWiseProduct(param)

        if (!res?.success) {
            showToast('error', "Try Again!!!", 'Counld Not Fetch Product Details.')
        }

    }, [productDetailsMeta?.variation_group_id])


    const renderV1 = useCallback(({ item }: any) => {

        if (variationName1 === 'color') {
            return (
                <TouchableOpacity
                    disabled={!item?.is_selected}
                    style={[styles.v1ImgContainer,
                    selectedV1Name === item.name && styles.activeVariation]}
                    onPress={() => getVariationWiseProduct({ v1: true, v2: false, v1name: item?.name, v2name: selectedV2Name, extradata: item })}
                >
                    {
                        !item?.is_selected &&
                        <View style={styles.disable} />
                    }
                    <CacheImage
                        uri={item?.main_img}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            )
        } else {
            return (
                <TouchableOpacity
                    style={[styles.variationLabelContainer, selectedV1Name === item.name && styles.activeVariation]}
                    disabled={!item?.is_selected}
                    onPress={() => getVariationWiseProduct({ v1: true, v2: false, v1name: item?.name, v2name: selectedV2Name, extradata: item })}
                >
                    {
                        !item?.is_selected &&
                        <View style={styles.disable} />
                    }
                    <Text style={styles.label}>{item?.name}</Text>
                </TouchableOpacity>
            )
        }
    }, [variationName1, selectedV1Name, getVariationWiseProduct, selectedV2Name])

    const renderV2 = useCallback(({ item }: any) => {
        if (variationName2 === 'color') {
            return (
                <TouchableOpacity
                    style={[styles.v1ImgContainer, selectedV1Name === item.name && styles.activeVariation]}
                    disabled={!item?.is_selected}
                    onPress={() => getVariationWiseProduct({ v1: false, v2: true, v1name: selectedV1Name, v2name: item?.name, extradata: item })}
                >
                    {
                        !item?.is_selected &&
                        <View style={styles.disable} />
                    }
                    <CacheImage
                        uri={item?.main_img}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            )
        } else {
            return (
                <TouchableOpacity
                    style={[styles.variationLabelContainer, selectedV2Name === item.name && styles.activeVariation]}
                    disabled={!item?.is_selected}
                    onPress={() => getVariationWiseProduct({ v1: false, v2: true, v1name: selectedV1Name, v2name: item?.name, extradata: item })}
                >
                    {
                        !item?.is_selected &&
                        <View style={styles.disable} />
                    }
                    <Text style={styles.label}>{item?.name}</Text>
                </TouchableOpacity>
            )
        }
    }, [variationName2, selectedV1Name, getVariationWiseProduct, selectedV2Name])

    const separator = useCallback(() => <View style={styles.separator} />, [])

    return (
        <View style={styles.container}>
            {
                loading &&
                <ActivityIndicator size={'small'} color={colors.black} />
            }
            {
                variation1?.length > 0 &&
                <>
                    <View style={styles.row}>
                        <Text style={styles.v1Name}>
                            {variationName1} : <Text style={styles.selectedVariationName}>{selectedV1Name}</Text>
                        </Text>
                        {
                            variation1?.length > 4 &&
                            <Text style={styles.v1Name}>Available {variationName1}: {variation1?.length}</Text>
                        }
                    </View>
                    <FlatList
                        data={variation1}
                        keyExtractor={(_, index) => index + 'v1'}
                        renderItem={renderV1}
                        horizontal
                        style={{ marginTop: 8 }}
                        showsHorizontalScrollIndicator={false}
                        ItemSeparatorComponent={separator}
                    />
                </>
            }

            {
                variation2?.length > 0 &&
                <>
                    <View style={[styles.row, { marginTop: 15 }]}>
                        <Text style={styles.v1Name}>
                            {variationName2} : <Text style={styles.selectedVariationName}>{selectedV2Name}</Text>
                        </Text>
                        {
                            variation2?.length > 4 &&
                            <Text style={styles.v1Name}>Available {variationName2}: {variation2?.length}</Text>
                        }
                    </View>
                    <FlatList
                        data={variation2}
                        keyExtractor={(_, index) => index + 'v1'}
                        renderItem={renderV2}
                        horizontal
                        style={{ marginTop: 8 }}
                        ItemSeparatorComponent={separator}
                        showsHorizontalScrollIndicator={false}
                    />
                </>
            }
        </View>
    )
}

export default memo(ProductVariations)

const styles = StyleSheet.create({
    container: {
        marginVertical: 10
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    v1Name: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.grey2,
        textTransform: 'capitalize'
    },
    selectedVariationName: {
        fontFamily: fonts.medium,
        color: colors.blue4
    },
    v1ImgContainer: {
        width: ms(50),
        height: ms(50),
        borderRadius: 6,
        overflow: 'hidden',
        marginRight: 10
    },
    image: {
        width: '100%',
        height: '100%'
    },
    activeVariation: {
        borderWidth: 1,
        borderColor: colors.grey21
    },
    disable: {
        position: 'absolute',
        height: '100%',
        width: '100%',
        backgroundColor: colors.transparentWhite,
        zIndex: 999,
        alignSelf: 'center'
    },
    variationLabelContainer: {
        paddingHorizontal: ms(10),
        paddingVertical: ms(8),
        borderRadius: 6,
        justifyContent: 'center',
        // backgroundColor: 'red'
        borderWidth: 1,
        borderColor: colors.grey14
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.grey23
    },
    separator: {
        marginRight: 10
    }
})