import { View, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { useAppSelector } from '../../../redux/store'
import HeadingSection from '../component/HeadingSection'
import CacheImage from '../../component/CacheImage'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { ms } from '../../constants/scale'
import { colors } from '../../constants/colors'
import { getRandomProduct } from '../../../features/home/homeApi'
import { useNavigation } from '@react-navigation/native'

interface BrandTemplate1Interface {
    sectionId?: string
}

const BrandTemplate1: FC<BrandTemplate1Interface> = ({
    sectionId = ''
}) => {

    const navigation = useNavigation<any>()
    const { cmsData } = useAppSelector(state => state.home)
    const brandTemplate1 = cmsData?.[sectionId]

    const brandAspectRatio = useImageAspectRatio(brandTemplate1?.brands?.[0]?.image) || 1;
    const bannerAspectRatio = useImageAspectRatio(brandTemplate1?.brands?.[0]?.mob_about_banner) || 1;
    const productAspectRatio = useImageAspectRatio(brandTemplate1?.productList?.[0]?.product_images?.main_img) || 1;
    const selectedBrand = useRef<any>(brandTemplate1?.brands?.[0] || null)
    const [productList, setProductList] = useState(brandTemplate1?.productList || [])


    useEffect(() => {
        if (brandTemplate1?.productList?.length) {
            selectedBrand.current = brandTemplate1?.brands?.[0]
            setProductList(brandTemplate1.productList)
        }
    }, [brandTemplate1])

    const getProducts = (brand_id: string) => {
        getRandomProduct('brand_id', brand_id).then(res => {
            if (res?.success) {
                setProductList(res?.data?.productList?.slice(0, 4) || [])
            }
        })
    }

    const onPressBrand = useCallback((data: any) => {
        selectedBrand.current = data
        getProducts(data?._id)
    }, [selectedBrand])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={[styles.brandCard, selectedBrand?.current?._id === item?._id && styles.selectedBrandCard]} onPress={() => onPressBrand(item)}>
                <CacheImage
                    uri={item?.image}
                    style={[styles.brandImage, { aspectRatio: brandAspectRatio }]}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        )
    }, [brandAspectRatio, selectedBrand, onPressBrand])

    const renderProductItem = useCallback(({ item }: any) => {
        // console.log(item);

        return (
            <TouchableOpacity style={[styles.productCard,]} onPress={() => navigation.navigate('productdetails', { product_id: item?._id })}>
                <CacheImage
                    uri={item?.product_images?.main_img}
                    style={[styles.productImage, { aspectRatio: productAspectRatio }]}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        )
    }, [productAspectRatio, navigation])

    const separator = () => <View style={styles.separator} />
    const separator2 = () => <View style={styles.separator2} />

    // if (!brandTemplate1) { return null }
    return (
        <View style={styles.container}>

            <HeadingSection
                heading={brandTemplate1?.subHeading}
                subHeading={brandTemplate1?.heading}
                headingStyle={{
                    textTransform: 'uppercase'
                }}
            />
            <FlatList
                data={brandTemplate1?.brands}
                keyExtractor={(item, index) => item?._id + index}
                renderItem={renderItem}
                horizontal
                ItemSeparatorComponent={separator}
                style={{
                    marginTop: 30,
                }}
                contentContainerStyle={styles.listContainerStyle}
                windowSize={4}
                initialNumToRender={4}
                maxToRenderPerBatch={4}
                removeClippedSubviews
                showsHorizontalScrollIndicator={false}
                extraData={selectedBrand}
            />

            {
                selectedBrand?.current?.mob_about_banner &&
                <TouchableOpacity style={styles.bannerImageContainer}>
                    <CacheImage
                        uri={selectedBrand?.current?.mob_about_banner}
                        style={[styles.banner, { aspectRatio: bannerAspectRatio }]}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            }

            <FlatList
                data={productList}
                keyExtractor={(item, index) => item?._id + index}
                renderItem={renderProductItem}
                numColumns={2}
                ItemSeparatorComponent={separator2}
                style={{
                    marginTop: 30,
                }}
                contentContainerStyle={styles.listContainerStyle}
                windowSize={4}
                initialNumToRender={4}
                maxToRenderPerBatch={4}
                removeClippedSubviews
                columnWrapperStyle={{
                    justifyContent: 'space-evenly'
                }}
            />

        </View>
    )
}

export default memo(BrandTemplate1)

const styles = StyleSheet.create({
    container: {
        // paddingTop: ms(10)
    },
    listContainerStyle: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        // backgroundColor: 'red'
    },
    brandCard: {
        borderRadius: 10,
        overflow: 'hidden',
        width: SCREEN_WIDTH * 0.15,
        backgroundColor: colors.white,
        justifyContent: 'center'
    },
    selectedBrandCard: {
        borderColor: colors.grey1,
        borderWidth: 2
    },
    brandImage: {
        width: '100%'
    },
    separator: {
        marginRight: ms(15)
    },
    bannerImageContainer: {
        width: SCREEN_WIDTH - 30,
        alignSelf: 'center',
        marginTop: 20,
        borderRadius: 10,
        overflow: 'hidden'
    },
    banner: {
        width: '100%'
    },
    productCard: {
        width: (SCREEN_WIDTH - ms(45)) / 2,
        borderRadius: 10,
        overflow: 'hidden'
    },
    productImage: {
        width: '100%'
    },
    separator2: {
        marginTop: ms(15)
    }
})
