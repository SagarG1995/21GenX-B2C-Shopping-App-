import { View, StyleSheet, FlatList, TouchableOpacity, Text } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import SearchBox from '../component/SearchBox'
import ShopMenu from '../component/ShopMenu'
import { getSlider } from '../../home/homeApi'
import { WINDOW_WIDTH } from '../../../shared/constants/dimensions'
import { isArray } from 'lodash'
import HeadingSection from '../../../shared/cms/component/HeadingSection'
import Trending from '../component/Trending'
import ShopSkeleton from '../../../shared/skeleton/ShopSkeleton'
import { getShopData } from '../shopApi'
import ProductCard from '../../../shared/component/ProductCard'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { useNavigation } from '@react-navigation/native'
import { clearAllFilters } from '../../filter/filterSlice'
import { useAppDispatch } from '../../../redux/store'
import AppFooterMenu from '../../../shared/component/AppFooterMenu'
import Slider from '../component/Slider'
// import { useAppSelector } from '../../../redux/store'

const Shop = () => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    // const { menu } = useAppSelector(s => s.shop)
    const [slider, setSlider] = useState<any[]>([])
    const [products, setProducts] = useState<any[]>([])
    const [trending, setTrending] = useState<any[]>([])
    const [loading, setLoading] = useState(false)


    const run = async (fn: Function, onSuccess?: Function) => {
        try {
            const res = await fn()
            onSuccess?.(res)
        } catch (e) {
            console.log(e)
        }
    }
    const loadContent = useCallback(async () => {
        setLoading(true);
        await Promise.allSettled([
            run(
                () => getSlider('?title=New launch'),
                (data: any) => isArray(data) ? setSlider(data ?? []) : []
            ),
            run(
                () => getShopData(),
                (data: any) => {
                    // console.log(data);
                    if (data?.success) {
                        setProducts(data?.data?.best_selling_product)
                        setTrending(data?.data?.trending)
                    }
                }
            ),
        ])
        setLoading(false)
    }, [])

    useEffect(() => {
        const init = async () => {
            // const showLoader = menu.length === 0;
            await loadContent();
        };

        init();
    }, [loadContent]);

    const header = useCallback(() => {
        return (
            <>
                <ShopMenu />
                <HeadingSection
                    heading='Unveiling the Latest'
                    subHeading='New launch'
                    containerStyle={styles.mt_25}
                />
                <Slider
                    data={slider}
                    height={(WINDOW_WIDTH - 15) * 0.7}
                    containerStyle={styles.mt_15}
                />
                <Trending
                    products={trending}
                />
                {
                    (products?.length > 0) &&
                    <HeadingSection
                        heading='All eyes on'
                        subHeading='Our best seller'
                        containerStyle={[styles.mt_25, { marginBottom: 15 }]}
                    />
                }
            </>
        )
    }, [slider, trending, products])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard data={item} />
        )
    }, [])

    const footer = useCallback(() => {
        return (
            <TouchableOpacity style={{ marginTop: 10, paddingVertical: 10 }} onPress={() => { dispatch(clearAllFilters()); navigation.navigate('allproduct') }}>
                <Text style={styles.buttonLabel}>Dicover More...</Text>
            </TouchableOpacity>
        )
    }, [navigation, dispatch])

    return (
        <View style={styles.container}>
            <Header />
            <SearchBox />
            {
                loading ?
                    <ShopSkeleton />
                    :
                    <FlatList
                        data={products}
                        keyExtractor={(item) => item?._id}
                        renderItem={renderItem}
                        ListHeaderComponent={header}
                        ListFooterComponent={footer}
                        contentContainerStyle={{
                            paddingBottom: 30
                        }}
                        numColumns={2}
                        columnWrapperStyle={{
                            justifyContent: 'space-evenly'
                        }}
                    />
            }
            <AppFooterMenu />
        </View>
    )
}

export default Shop


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    mt_15: {
        marginTop: 15
    },
    mt_25: {
        marginTop: 25
    },
    content: {
        flexGrow: 1,
        paddingBottom: 30,
        backgroundColor: colors.bgcolor,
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