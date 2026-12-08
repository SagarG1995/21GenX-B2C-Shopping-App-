import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import UtilityMenu from '../component/UtilityMenu'
import { colors } from '../../../shared/constants/colors'
import GridSection from '../component/GridSection'
import { ms } from '../../../shared/constants/scale'
import { getUtility } from '../utilityApi'
import { getRandomProducts } from '../../product/productApi'
import ProductCard from '../../../shared/component/ProductCard'
import SearchBox from '../component/SearchBox'
import UtilitySkeleton from '../../../shared/skeleton/UtilitySkeleton'

const Utility = () => {

    const [gridData, setGridData] = useState<any[]>([])
    const [products, setProducts] = useState<any[]>([])
    const [loading, setLoading] = useState(false)

    const getUtilities = useCallback(async () => {
        setLoading(true)
        const res = await getUtility()
        setLoading(false)
        if (res?.success) {
            setGridData(res?.data?.luxury_living || [])
        }
    }, [])

    const getProducts = useCallback(async () => {
        const res = await getRandomProducts()
        if (res?.success) {
            setProducts(res?.data?.productList || [])
        }
    }, [])

    useEffect(() => {
        getUtilities()
        getProducts()
    }, [getUtilities, getProducts])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard
                data={item}
            />
        )
    }, [])

    const header = useCallback(() => {
        return (
            <>
                <UtilityMenu />
                <GridSection data={gridData} />
            </>
        )
    }, [gridData])
    const separator = useCallback(() => <View style={styles.separator} />, [])
    return (
        <View style={styles.container}>
            <Header />
            <SearchBox />
            {
                loading ?
                    <UtilitySkeleton />
                    :
                    <FlatList
                        data={products}
                        keyExtractor={(_, i) => i + ''}
                        renderItem={renderItem}
                        ListHeaderComponent={header}
                        numColumns={2}
                        columnWrapperStyle={{
                            justifyContent: 'space-evenly'
                        }}
                        contentContainerStyle={styles.listConainer}
                        ItemSeparatorComponent={separator}
                    />
            }
        </View>
    )
}

export default Utility

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listConainer: {
        flexGrow: 1,
        // backgroundColor: 'red',
        paddingBottom: ms(30)
    },
    separator: {
        marginTop: 15
    }
})