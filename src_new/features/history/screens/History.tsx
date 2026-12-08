import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import SegmentButtons from '../component/SegmentButtons'
import HorizontalCalender from '../component/HorizontalCalender'
import HistoryProductList from '../component/HistoryProductList'
import { ms } from '../../../shared/constants/scale'
import { deleteBrandHistory, deleteProductHistory, getBrandHistory, getProductHistory } from '../historyApi'
import { showToast } from '../../../shared/utils/toastConfig'
import HistoryBrandList from '../component/HistoryBrandList'
import { useAppSelector } from '../../../redux/store'
import HistorySkeleton from '../../../shared/skeleton/HistorySkeleton'

const History = () => {

    const { selectedBrands, selectedProducts } = useAppSelector(state => state?.history)

    const [activeMenu, setActiveMenu] = useState("Product")
    const [products, setProducts] = useState<any[]>([])
    const [brands, setBrands] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [showEdit, setShowEdit] = useState(false)

    const getProductData = useCallback(async (date: any = '') => {
        const filter = !date ? '' : date?.year + "-" + date?.month + "-" + date?.date
        setLoading(true)
        const res = await getProductHistory(filter)
        setLoading(false)
        if (res?.success) {
            setProducts(res?.data?.productList || [])
        } else {
            showToast('error', res?.message)
        }
    }, [])

    const getBrandsData = useCallback(async (date: any = '') => {
        const filter = !date ? '' : date?.year + "-" + date?.month + "-" + date?.date
        setLoading(true)
        const res = await getBrandHistory(filter)
        setLoading(false)
        if (res?.success) {
            setBrands(res?.data?.brandList || [])
        } else {
            showToast('error', res?.message)
        }
    }, [])


    useEffect(() => {
        if (activeMenu === "Product") {
            getProductData()
        } else {
            getBrandsData()
        }
    }, [activeMenu, getBrandsData, getProductData])

    const onPressDelete = () => {
        setShowEdit(false)
        if (activeMenu === 'Product') {
            deleteSelectedProducts()
        } else {
            deleteSelectedbrands()
        }
    }

    const deleteSelectedProducts = async () => {
        if (!selectedProducts?.length) return

        const param = {
            recentIds: selectedProducts
        }
        setLoading(true)
        const res = await deleteProductHistory(param)
        setLoading(true)
        if (res?.success) {
            getProductData()
        }
    }

    const deleteSelectedbrands = async () => {

        if (!selectedBrands?.length) return

        const param = {
            recentIds: selectedBrands
        }
        setLoading(true)
        const res = await deleteBrandHistory(param)
        setLoading(true)
        if (res?.success) {
            getBrandsData()
        }
    }

    const renderProductItem = useCallback(({ item, }: any) => {
        return (
            <HistoryProductList
                data={item}
                showCheckBox={showEdit}
            />
        )
    }, [showEdit])

    const renderBrandItem = useCallback(({ item, }: any) => {
        return (
            <HistoryBrandList
                data={item}
                showCheckBox={showEdit}
            />
        )
    }, [showEdit])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    return (
        <View style={styles.container}>
            <Header onPressEdit={setShowEdit} onPressDelete={onPressDelete} />
            <SegmentButtons
                buttons={[
                    "Product",
                    "Brand"
                ]}
                onPress={setActiveMenu}
            />
            <HorizontalCalender
                onSelectDate={(date) => {
                    if (activeMenu === "Product") {
                        getProductData(date)
                    } else {
                        getBrandsData(date)
                    }
                }}
            />
            {
                loading ?
                    <HistorySkeleton />
                    :
                    <FlatList
                        key={activeMenu}
                        data={activeMenu === 'Product' ? products : brands}
                        keyExtractor={(item) => item?._id}
                        renderItem={activeMenu === 'Product' ? renderProductItem : renderBrandItem}
                        contentContainerStyle={{
                            flexGrow: 1,
                            paddingBottom: 30
                        }}
                        style={{
                            marginTop: 15
                        }}
                        ItemSeparatorComponent={separator}
                    />
            }

        </View>
    )
}

export default History


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor,
    },
    separator: {
        marginTop: ms(15)
    }
})