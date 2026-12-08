import { View, FlatList, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { getProductsByBrandSlug } from '../../product/productApi'
import { showToast } from '../../../shared/utils/toastConfig'
import ProductCard from '../../../shared/component/ProductCard'
import { ms } from '../../../shared/constants/scale'
import { useRoute } from '@react-navigation/native'

interface ProductTab {

}
const ProductTab: FC<ProductTab> = ({

}) => {

    const route = useRoute<any>()
    const { brandSlug } = route.params;
    const loadingRef = useRef(false)
    const pageRef = useRef(1)
    const onEndReachedCalledDuringMomentum = React.useRef(true)
    const [products, setProducts] = useState<any[]>([])
    const [hasMore, setHasMore] = useState(true)


    const getProducts = useCallback(async () => {
        // console.log('brandSlug  P', brandSlug);

        if (loadingRef.current) return

        loadingRef.current = true
        const res = await getProductsByBrandSlug(brandSlug, pageRef.current, 10)
        // console.log(res);
        loadingRef.current = false

        if (res?.success) {
            const newProducts = res?.data?.productList || []
            setProducts(prev =>
                pageRef.current > 1
                    ? [...prev, ...newProducts]
                    : newProducts
            )
            setHasMore(newProducts.length > 0)
        } else {
            showToast('error', "Could Not Load Products.")
        }
    }, [brandSlug])

    useEffect(() => {
        // RESET STATE
        setProducts([])
        setHasMore(true)
        pageRef.current = 1
        // GETTING PRODUCTS
        getProducts()
    }, [getProducts])

    const loadMore = useCallback(async () => {
        if (
            loadingRef.current
            || !hasMore
        ) {
            return
        }
        pageRef.current = pageRef.current + 1
        getProducts()

    }, [hasMore, getProducts])



    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard data={item} />
        )

    }, [])
    const separator = useCallback(() => <View style={styles.separator} />, [])

    return (
        <FlatList
            // key={activeTab}
            data={products}
            keyExtractor={(item) => item?._id + ''}
            renderItem={renderItem}
            // ListHeaderComponent={listHeader}
            numColumns={2}
            columnWrapperStyle={
                { justifyContent: 'space-evenly' }
            }
            ItemSeparatorComponent={separator}
            contentContainerStyle={styles.listContainer}
            onMomentumScrollBegin={() => {
                onEndReachedCalledDuringMomentum.current = false
            }}
            onEndReached={() => {
                if (
                    !onEndReachedCalledDuringMomentum.current &&
                    !loadingRef.current &&
                    hasMore
                ) {
                    onEndReachedCalledDuringMomentum.current = true
                    loadMore()
                }
            }}
            onEndReachedThreshold={0.5}
        />
    )
}

export default memo(ProductTab)


const styles = StyleSheet.create({
    separator: {
        marginTop: ms(15)
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: ms(30)
    }
})