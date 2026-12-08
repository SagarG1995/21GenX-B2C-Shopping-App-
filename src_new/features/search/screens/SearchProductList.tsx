import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import { ms } from '../../../shared/constants/scale'
import SearchBox from '../component/SearchBox'
import AllProductSkeleton from '../../../shared/skeleton/AllProductSkeleton'
import EmptyPage from '../../../shared/component/EmptyPage'
import FilterButtons from '../../filterSearch/component/FilterButtons'
import { showToast } from '../../../shared/utils/toastConfig'
import { getSearchedProductsList } from '../searchApi'
import ProductCard from '../../../shared/component/ProductCard'
import { useAppSelector } from '../../../redux/store'

const SearchProductList = () => {

    const { search } = useAppSelector(s => s?.filtersearch)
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
        const res = await getSearchedProductsList(page);
        setLoading(false);
        setInitialLoading(false)

        if (res?.success) {
            const list = res?.data?.hits || [];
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
        ) : null;

    return (
        <View style={styles.container}>
            <Header heading='' />
            <SearchBox editable={false} value={search} />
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
                        onEndReachedThreshold={0.2}
                        onMomentumScrollBegin={() => {
                            onEndReachedCalledDuringMomentum.current = false;
                        }}
                    />
            }
            <FilterButtons onApply={onApplyFilter} />
        </View>
    )
}

export default SearchProductList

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