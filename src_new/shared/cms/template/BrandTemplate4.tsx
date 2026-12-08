import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useMemo, useState } from 'react'
import { useAppSelector } from '../../../redux/store'
import { fonts } from '../../constants/fonts'
import { colors } from '../../constants/colors'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { nf } from '../../constants/scale'
import CustomDropdown from '../../component/CustomDropdown'
import HorizontalProductSkeleton from '../../skeleton/HorizontalProductSkeleton'
import CacheImage from '../../component/CacheImage'
import { getFilterContent } from '../../../features/home/homeApi'
import { getProductByBrands } from '../../../features/brand/brandApi'
import { useNavigation } from '@react-navigation/native'


interface BrandTemplate4Interface {
    sectionId?: string
}

const BrandTemplate4: FC<BrandTemplate4Interface> = ({
    sectionId = ''
}) => {
    const navigation = useNavigation<any>()
    const { cmsData } = useAppSelector(state => state.home)
    const brandTemplate4 = cmsData?.[sectionId]
    const { brands } = useAppSelector(state => state?.brand)
    // console.log(brandTemplate4);

    const [selectedBrand, setSelectedBrand] = useState<any>(null)
    const [data, setData] = useState<any[]>([])
    const [loading, setLoading] = useState(false)

    const allBrands = useMemo(() => {
        return brands?.map((item: { name: any; slug: any }) => {
            return {
                ...item,
                label: item?.name,
                value: item?.slug
            }
        })
    }, [brands])

    const getProductByBrand = useCallback(async () => {
        setLoading(true)
        const res = await getProductByBrands(selectedBrand)
        setLoading(false)

        if (res?.success) {
            if (res?.data?.productList && res?.data?.productList?.length) {
                setData(res?.data?.productList || [])
            }
        }
    }, [selectedBrand])

    const getBrands = useCallback(async () => {
        let ids = brandTemplate4?.ids
            ?.map((item: any) => item?.id)
            .join('","')

        ids = '["' + ids + '"]'
        setLoading(true)
        const res = await getFilterContent(brandTemplate4?.section_name, ids)
        setLoading(false)
        if (res?.success) {
            setData(res?.data?.response?.data || [])
        }
    }, [brandTemplate4])

    useEffect(() => {
        if (selectedBrand) {
            getProductByBrand()
        } else {
            getBrands()
        }
    }, [getProductByBrand, selectedBrand, getBrands])

    const renderCard = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.brandCard} onPress={() => !selectedBrand ? navigation.navigate('individualbrand', { brand_slug: item?.slug }) : navigation.navigate('productdetails', { product_id: item?._id })} >
                <CacheImage
                    uri={selectedBrand ? item?.product_images?.main_img : item?.product_banner}
                    resizeMode='cover'
                    style={styles.brandCardImage}
                />
                {
                    selectedBrand ?
                        <>
                            <Text style={[styles.category, { marginTop: 0, textTransform: 'capitalize' }]} numberOfLines={2}>{item?.item_name}</Text>
                            <Text style={[styles.category, { fontFamily: fonts.semiBold, marginTop: 8 }]} numberOfLines={2}>₹{item?.list_price}</Text>
                        </>
                        :
                        <>
                            <View style={[styles.row, { marginTop: 8 }]}>
                                <Text style={styles.brandName} numberOfLines={2}>{item?.name}</Text>
                                <CacheImage uri={item?.country?.image} resizeMode='contain' style={{ width: 20, height: 20 }} />
                            </View>
                            <Text style={styles.category} numberOfLines={1} adjustsFontSizeToFit>{item?.category?.[0]?.category_name}</Text>
                        </>
                }

            </TouchableOpacity>
        )
    }, [navigation, selectedBrand])

    const separator = useCallback(() => <View style={styles.separator} />, [])

    // if (!data?.length) return null
    return (
        <View style={styles.container}>
            {
                data?.length > 0 &&
                <View style={[styles.row, { paddingHorizontal: 15 }]}>
                    <View style={[styles.flex1]}>
                        <Text style={styles.subHeading}>
                            {
                                brandTemplate4?.subHeading.trim()
                            }
                        </Text>
                        <Text style={styles.heading}>
                            {
                                brandTemplate4?.heading.trim()
                            }
                        </Text>
                    </View>
                    <CustomDropdown
                        search={false}
                        placeholder={'All Brands'}
                        data={[
                            {
                                label: 'All Brands',
                                value: 'all'
                            },
                            ...allBrands
                        ]}
                        maxHeight={250}
                        containerStyle={{
                            width: '32%',
                        }}
                        onSelect={e => setSelectedBrand(e?.value === 'all' ? null : e?.value)}
                        customStyle={{
                            borderColor: colors.black,
                            borderWidth: 1,
                            backgroundColor: colors.bgcolor,
                            marginTop: 0,
                            height: 30
                        }}
                    />
                </View>
            }
            {
                loading ?
                    <HorizontalProductSkeleton />
                    :
                    <FlatList
                        data={data}
                        keyExtractor={(item, index) => item?._id || index + ''}
                        renderItem={renderCard}
                        horizontal
                        ItemSeparatorComponent={separator}
                        style={{
                            marginTop: 10
                        }}
                        contentContainerStyle={styles.listContainer}
                        showsHorizontalScrollIndicator={false}
                    />
            }
        </View>
    )
}

export default memo(BrandTemplate4)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    flex1: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    subHeading: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        lineHeight: 20,
    },
    heading: {
        flexShrink: 1,
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.black,
        marginTop: 5,
        lineHeight: 23,
        textTransform: 'uppercase'
    },
    separator: {
        marginRight: 10
    },
    listContainer: {
        flexGrow: 1,
        paddingVertical: 15,
        paddingHorizontal: 15
    },
    brandCard: {
        padding: 6,
        backgroundColor: colors.white,
        borderRadius: 10,
        width: ((SCREEN_WIDTH - 10) / 2.5),
        boxShadow: [
            {
                offsetX: 1,
                offsetY: 1,
                blurRadius: 4,
                spreadDistance: -2,
                color: colors.grey1,
            },
        ]
    },
    brandCardImage: {
        width: '100%',
        height: ((SCREEN_WIDTH - 10) / 2.5),
        borderRadius: 10,
        // backgroundColor: 'red'
    },
    brandName: {
        flex: 1,
        flexShrink: 1,
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.black,
    },
    category: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: nf(11),
        color: colors.black,
        marginTop: 2,
        textTransform: 'uppercase'
    },
})