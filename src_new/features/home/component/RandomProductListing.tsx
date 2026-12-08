import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useState } from 'react'
import HeadingSection from '../../../shared/cms/component/HeadingSection'
import { ms, nf } from '../../../shared/constants/scale'
import ProductCard from '../../../shared/component/ProductCard'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { useNavigation } from '@react-navigation/native'
import { useAppDispatch } from '../../../redux/store'
import { clearAllFilters } from '../../filter/filterSlice'
import { getRandomProducts } from '../../product/productApi'
import AllProductSkeleton from '../../../shared/skeleton/AllProductSkeleton'

interface RandomProductListing {
    products?: any[]
}

const RandomProductListing: FC<RandomProductListing> = ({
    products = []
}) => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    // const [loading, setLoading] = useState(true)



    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard
                data={item}
            />
        )
    }, [])

    return (
        <View style={styles.container}>
            {
                products?.length > 0 &&
                <HeadingSection
                    heading='Explore show-stopping products'
                    subHeading='DISCOVER LUXURY REDEFINED'
                />
            }
            <FlatList
                data={products}
                scrollEnabled={false}
                keyExtractor={(i) => i?._id}
                renderItem={renderItem}
                numColumns={2}
                columnWrapperStyle={{
                    justifyContent: 'space-evenly'
                }}
                style={{
                    marginTop: 15
                }}
            />
            <TouchableOpacity style={{ marginTop: 10, paddingVertical: 10 }} onPress={() => { dispatch(clearAllFilters()); navigation.navigate('allproduct') }}>
                <Text style={styles.buttonLabel}>Dicover More...</Text>
            </TouchableOpacity>

        </View>
    )
}

export default memo(RandomProductListing)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(20)
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.black,
        textAlign: 'center',
        textDecorationLine: 'underline',
        textTransform: 'uppercase'
    }
})