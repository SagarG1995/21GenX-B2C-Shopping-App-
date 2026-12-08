import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import ProductCard from '../../../shared/component/ProductCard'
import { ms } from '../../../shared/constants/scale'
import EmptyPage from '../../../shared/component/EmptyPage'
import SearchBox from '../component/SearchBox'
import FilterButtons from '../../filter/component/FilterButtons'
import { getFilteredProducts } from '../productApi'
import { showToast } from '../../../../src/utils/toast'
// import { useAppSelector } from '../../../redux/store'
import AllProductSkeleton from '../../../shared/skeleton/AllProductSkeleton'

const ProductListing = () => {
    const onEndReachedCalledDuringMomentum = useRef(true);
    const [page, setPage] = useState(1)
    const [products, setProducts] = useState<any[]>([])
    const [initialLoading, setInitialLoading] = useState(false);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [refresh, setRefresh] = useState(false);

    const getProducts = async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        if (page === 1) {
            setInitialLoading(true)
        }
        const res = await getFilteredProducts(page);
        setLoading(false);
        setInitialLoading(false)

        if (res?.success) {
            const list = res?.data?.productList || [];
            setProducts(prev =>
                page === 1 ? list : [...prev, ...list]
            );
            // If API returns no data, stop pagination
            if (list.length === 0) {
                setHasMore(false);
            }
        } else {
            showToast('error', res?.message)
        }
    }

    useEffect(() => {
        getProducts()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, refresh])

    const onApplyFilter = () => {
        setProducts([]);
        setHasMore(true);
        if (page === 1) {
            setRefresh(prev => !prev); // Triggers useEffect
        } else {
            setPage(1); // Triggers useEffect
        }
    };

    const onEndReached = () => {
        if (
            !onEndReachedCalledDuringMomentum.current &&
            !loading &&
            hasMore
        ) {
            onEndReachedCalledDuringMomentum.current = true;
            setPage(prev => prev + 1);
        }
    };

    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard
                data={item}
            />
        )
    }, [])

    const empty = useCallback(() => <EmptyPage page='allproduct' />, [])
    const footer = () =>
        loading ? (
            <AllProductSkeleton showBanner={false} />
            // <ActivityIndicator
            //     style={{ marginVertical: 20 }}
            //     color={colors.black}
            // />
        ) : null;
    return (
        <View style={styles.container}>
            <Header showShareIcon={false} />
            <SearchBox />
            {
                initialLoading ?
                    <AllProductSkeleton showBanner={false} />
                    :
                    <FlatList
                        data={products}
                        keyExtractor={(item) => item?._id + ''}
                        renderItem={renderItem}
                        contentContainerStyle={styles.listContainer}
                        ListEmptyComponent={empty}
                        ListFooterComponent={footer}
                        numColumns={2}
                        columnWrapperStyle={{
                            justifyContent: 'space-evenly'
                        }}
                        onEndReached={onEndReached}
                        onEndReachedThreshold={0.5}
                        onMomentumScrollBegin={() => {
                            onEndReachedCalledDuringMomentum.current = false;
                        }}
                    />
            }
            <FilterButtons onApply={onApplyFilter} />
        </View>
    )
}

export default ProductListing

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: ms(30),
        paddingTop: 15,
        backgroundColor: colors.bgcolor
    }
})