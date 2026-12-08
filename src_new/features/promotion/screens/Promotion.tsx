import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useRoute } from '@react-navigation/native';

import Header from '../component/Header';
import FilterButtons from '../component/FilterButtons';

import ProductCard from '../../../shared/component/ProductCard';
import EmptyPage from '../../../shared/component/EmptyPage';
import AllProductSkeleton from '../../../shared/skeleton/AllProductSkeleton';

import { colors } from '../../../shared/constants/colors';

import {
    getPromotionFilter,
    getPromotionProducts,
} from '../promotionApi';
import { showToast } from '../../../shared/utils/toastConfig';
import BrandsRow from '../component/BrandsRow';

const Promotion = () => {
    const route = useRoute<any>();
    const onEndReachedCalledDuringMomentum = useRef(true);

    const [page, setPage] = useState(1)
    const [products, setProducts] = useState<any[]>([])
    const [initialLoading, setInitialLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [refresh, setRefresh] = useState(false);
    const [filterType, setFilterType] = useState('');
    const [categorySlug, setCategorySlug] = useState<any[]>([])
    const [brandSlug, setBrandSlug] = useState<any[]>([])
    const [productIds, setProductIds] = useState<any[]>([])


    /**
     * Fetch Products
     */
    const getProducts = async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        if (page === 1) {
            setInitialLoading(true)
        }
        // console.log('filterType ', filterType);
        const res = await getPromotionProducts(page, filterType, categorySlug, brandSlug, productIds);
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
        // if (page > 1)
        if (!filterType) return;
        getProducts()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, refresh, filterType])

    /**
     * Get Filter
     */
    useEffect(() => {
        const init = async () => {
            const res = await getPromotionFilter(route?.params);
            console.log(res);

            if (res?.success) {
                const data = res?.data
                const type = data?.data?.targetType

                if (type === 'category') {
                    setCategorySlug(
                        data?.filters?.child_category_slug
                    )
                }
                if (type === 'brand') {
                    setBrandSlug(
                        data?.filters?.brand_slug
                    )
                }
                if (type === 'product') {
                    setProductIds(
                        data?.filters?.session_ids
                    )
                }
                setFilterType(
                    type || '',
                )
            }
            setInitialLoading(false)
        };
        init();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [route?.params]);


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

    const onApplyFilter = () => {
        setProducts([]);
        setHasMore(true);
        setInitialLoading(true)
        if (page === 1) {
            setRefresh(prev => !prev); // Triggers useEffect
        } else {
            setPage(1); // Triggers useEffect
            // getProducts()
        }
    };


    const renderItem = useCallback(({ item }: any) => <ProductCard data={item} />, []);
    const renderFooter = useCallback(() => {
        if (!loading) return null;
        return <AllProductSkeleton showBanner={false} />;
    }, [loading]);
    const renderEmpty = useCallback(() => <EmptyPage page="allproduct" />, []);
    const listHeader = useCallback(() => {
        return (
            <BrandsRow />
        )
    }, [])

    return (
        <View style={styles.container}>
            <Header />

            {initialLoading ? (
                <AllProductSkeleton />
            ) : (
                <FlatList
                    data={products}
                    renderItem={renderItem}
                    keyExtractor={(item, index) =>
                        `${item._id}-${index}`
                    }
                    numColumns={2}
                    initialNumToRender={10}
                    maxToRenderPerBatch={10}
                    windowSize={10}
                    removeClippedSubviews
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                    columnWrapperStyle={{
                        justifyContent: 'space-between',
                    }}
                    onEndReachedThreshold={0.3}
                    onEndReached={onEndReached}
                    onMomentumScrollBegin={() => {
                        onEndReachedCalledDuringMomentum.current = false;
                    }}
                    ListHeaderComponent={listHeader}
                    ListFooterComponent={renderFooter}
                    ListEmptyComponent={renderEmpty}
                />
            )}
            {
                (products?.length > 0 && !initialLoading && !loading) &&
                <FilterButtons
                    onApply={onApplyFilter}
                />
            }
        </View>
    );
};

export default Promotion;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor,
    },
    listContainer: {
        flexGrow: 1,
        paddingHorizontal: 15,
        paddingBottom: 30,
        paddingTop: 20,
        backgroundColor: colors.bgcolor,
    },
});