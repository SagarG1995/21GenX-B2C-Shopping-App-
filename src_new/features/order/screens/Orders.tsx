import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import OrderStatusMenu from '../component/OrderStatusMenu'
import { useFocusEffect, useRoute } from '@react-navigation/native'
import { getOrders } from '../orderApi'
import { showToast } from '../../../shared/utils/toastConfig'
import EmptyPage from '../../../shared/component/EmptyPage'
import OrderListCard from '../component/OrderListCard'
import OrderReviewBottomSheet from '../component/OrderReviewBottomSheet'

const Orders = () => {

    let onEndReachedCalledDuringMomentum = useRef<boolean>(true);
    const orderfilter = useRoute<any>().params?.orderFilter ?? 'all'


    const [loading, setLoading] = useState(false)
    const [orders, setOrders] = useState<any[]>([])
    const [selectedFilterSlug, setSelectedFilterSlug] = useState<any>(orderfilter || 'all')
    const [page, setPage] = useState(1)
    const [hasMore, setHasMore] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [reviewProduct, setReviewProduct] = useState<any>(null)
    const [openReviewModal, setOpenReviewModal] = useState(false)


    const getMyOrders = useCallback(async (pageNumber: number) => {

        pageNumber === 1 ? setLoading(true) : setLoadingMore(true);
        const res = await getOrders(selectedFilterSlug, pageNumber);
        if (res?.success) {
            const data = res?.data?.response || [];
            if (pageNumber === 1) {
                setOrders(data);
            } else {
                setOrders(prev => [...prev, ...data]);
            }
            // No more data
            if (data.length === 0) {
                setHasMore(false);
            } else {
                setHasMore(true);
            }
        } else {
            showToast("error", res?.message);
        }
        setLoading(false);
        setLoadingMore(false);
    }, [selectedFilterSlug]);


    useFocusEffect(
        useCallback(() => {
            setPage(1);
            setOrders([])
            setHasMore(true);
            getMyOrders(1);
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [getMyOrders, selectedFilterSlug])
    )

    // useEffect(() => {
    //     setPage(1);
    //     setHasMore(true);
    //     getMyOrders(1);
    // }, [selectedFilterSlug, getMyOrders]);

    useEffect(() => {
        if (page > 1) {
            getMyOrders(page);
        }
    }, [page, getMyOrders]);

    const loadMore = useCallback(() => {
        if (
            !loading &&
            !loadingMore &&
            hasMore &&
            !onEndReachedCalledDuringMomentum.current
        ) {
            onEndReachedCalledDuringMomentum.current = true;
            setPage(prev => prev + 1);
        }
    }, [hasMore, loading, loadingMore, onEndReachedCalledDuringMomentum])

    const handleReviewSuccess = useCallback(async () => {
        setPage(1);
        setOrders([])
        await getMyOrders(1);
    }, [getMyOrders]);

    const renderItem = ({ item }: any) => {
        return (
            <OrderListCard
                data={item}
                onPressReview={(product: any) => { setOpenReviewModal(true); setReviewProduct(product) }}
            />
        )
    }

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const empty = useCallback(() => !loading && <EmptyPage page="orderhistory" />, [loading])
    const footer = useCallback(() => loadingMore && <ActivityIndicator color={colors.black} size={'small'} style={{ paddingVertical: 10 }} />, [loadingMore])
    return (
        <View style={styles.container}>
            <Header />
            <OrderStatusMenu selectedFilterSlug={selectedFilterSlug} onFilterChange={setSelectedFilterSlug} />
            <FlatList
                data={orders}
                keyExtractor={(item) => item?.user_order_id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                initialNumToRender={10}
                windowSize={9}
                removeClippedSubviews
                onEndReached={loadMore}
                onEndReachedThreshold={0.3}
                ListEmptyComponent={empty}
                ItemSeparatorComponent={separator}
                onMomentumScrollBegin={() => { onEndReachedCalledDuringMomentum.current = false }}
                ListFooterComponent={footer}
            />
            {
                openReviewModal &&
                <OrderReviewBottomSheet
                    product={reviewProduct}
                    onClose={() => setOpenReviewModal(false)}
                    // onSuccess={() => getMyOrders(page)}
                    onSuccess={handleReviewSuccess}
                />
            }
        </View>
    )
}

export default Orders


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor,
    },
    listContainer: {
        flexGrow: 1,
        paddingTop: 10,
        paddingHorizontal: 15,
        paddingBottom: 80,
        // backgroundColor: 'pink'
    },
    separator: {
        marginTop: 15
    }
})