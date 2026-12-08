import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { useAppSelector } from '../../../redux/store'
import HeadingSection from '../component/HeadingSection'
import CacheImage from '../../component/CacheImage'
import { useImageAspectRatio } from '../../hooks/useImageAspectRatio'
import { SCREEN_WIDTH } from '../../constants/dimensions'
import { colors } from '../../constants/colors'
import { ms, nf } from '../../constants/scale'
import { fonts } from '../../constants/fonts'
import { getRandomProduct } from '../../../features/home/homeApi'
import HorizontalProductView from '../../component/HorizontalProductView'
import HorizontalProductSkeleton from '../../skeleton/HorizontalProductSkeleton'

interface CountryTemplate1Interface {
    sectionId?: string
}

const CountryTemplate1: FC<CountryTemplate1Interface> = ({
    sectionId = ''
}) => {


    const { cmsData } = useAppSelector(state => state.home)
    const countryTemplate1 = cmsData?.[sectionId]

    const countryAspectRatio = useImageAspectRatio(countryTemplate1?.countries?.[0]?.country_banner) || 1;
    const selectedCountry = useRef<any>(countryTemplate1?.countries?.[0] || null)

    const [loading, setLoading] = useState(false)
    const [productList, setProductList] = useState<any[]>(countryTemplate1?.productList || [])


    useEffect(() => {
        if (countryTemplate1?.productList?.length) {
            selectedCountry.current = countryTemplate1?.countries?.[0]
            setProductList(countryTemplate1.productList)
        }
    }, [countryTemplate1])

    const getProducts = async (country_id: string) => {
        setLoading(true)
        const res = await getRandomProduct('country_id', country_id)
        setLoading(false)
        if (res?.success) {
            setProductList(res?.data?.productList || [])
        }
    }

    const onPressCountry = useCallback((data: any) => {
        selectedCountry.current = data
        getProducts(data?._id)
    }, [])

    const renderItem = useCallback(({ item }: any) => {

        const isSelected = selectedCountry?.current?._id === item?._id

        return (
            <TouchableOpacity style={[styles.card]} onPress={() => onPressCountry(item)}>
                <CacheImage
                    uri={item?.country_banner}
                    style={[
                        styles.cardImage,
                        isSelected && styles.selectedCardImage,
                        { aspectRatio: countryAspectRatio }
                    ]}
                    resizeMode="cover"
                />
                <View style={[styles.countryLabelContainer, isSelected && styles.selectedCard]}>
                    <Text style={styles.countryLabel}>{item?.name}</Text>
                </View>
            </TouchableOpacity>
        )
    }, [countryAspectRatio, selectedCountry, onPressCountry])

    const separator = () => <View style={styles.separator} />

    return (
        <View style={styles.container}>
            <HeadingSection
                heading={countryTemplate1?.subHeading}
                subHeading={countryTemplate1?.heading}
                headingStyle={{
                    textTransform: 'uppercase'
                }}
            />
            <FlatList
                data={countryTemplate1?.countries}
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
                extraData={selectedCountry}
            />
            {
                loading ?
                    <HorizontalProductSkeleton />
                    :
                    productList?.length > 0 &&
                    <HorizontalProductView
                        data={productList}
                        listStyle={{ marginTop: ms(5) }}
                        listContainerStyle={{ paddingHorizontal: ms(15) }}
                    />
            }
        </View>
    )
}

export default memo(CountryTemplate1)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'red'
    },
    listContainerStyle: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
    },
    card: {
        borderRadius: 10,
        width: SCREEN_WIDTH * 0.17,
        backgroundColor: colors.white,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    selectedCard: {
        backgroundColor: colors.transparentBlack
    },
    cardImage: {
        width: '100%',
    },
    countryLabelContainer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: colors.transparentBlack2,
        zIndex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    countryLabel: {
        flexShrink: 1,
        textAlign: 'center',
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.white,
        letterSpacing: 0.4
    },
    selectedCardImage: {
        transform: [{ scale: 1.2 }]
    },
    separator: {
        marginRight: ms(8)
    },
})