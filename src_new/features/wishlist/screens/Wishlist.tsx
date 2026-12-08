import { View, StyleSheet, FlatList, Image, Text } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import { useNavigation } from '@react-navigation/native'
import { getWishlistItems } from '../wishlistApi'
import { showToast } from '../../../shared/utils/toastConfig'
import ProductCard from '../../../shared/component/ProductCard'
import { ms, nf } from '../../../shared/constants/scale'
import WishlistSkeleton from '../../../shared/skeleton/WishlistSkeleton'
import { images } from '../../../shared/constants/images'
import { fonts } from '../../../shared/constants/fonts'
import { useAppSelector } from '../../../redux/store'

const Wishlist = () => {
    const navigation = useNavigation()
    const { wishlistIds } = useAppSelector(state => state?.wishlist)

    const [loading, setLoading] = useState(false)
    const [products, setProducts] = useState<any[]>([])

    const getWishList = useCallback(async () => {

        setLoading(true)
        const res = await getWishlistItems()
        // console.log(res);
        setLoading(false)
        if (res?.success) {
            setProducts(res?.data?.wishlist_data || [])
        } else {
            showToast('error', "Oops 😞", res?.message)
        }
    }, [])

    useEffect(() => {
        getWishList()
    }, [navigation, getWishList, wishlistIds])


    const renderItem = useCallback(({ item }: any) => {
        return <ProductCard data={{ ...item, _id: item?.product_id }} />
    }, [])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const emptyList = useCallback(() =>
        <View style={styles.emptyContainer}>
            <Image source={images.emptywishlist} resizeMode='contain' style={styles.emptyImage} />
            <Text style={styles.label}>Oops! Wishlist is Empty</Text>
            <Text style={styles.subLabel}>Start exploring and add your favorite products to your wishlist!</Text>
        </View>
        , [])

    return (
        <View style={styles.container}>
            <Header />
            {
                loading ?
                    <WishlistSkeleton />
                    :
                    <FlatList
                        data={products}
                        keyExtractor={(item) => item?.wishlist_id}
                        renderItem={renderItem}
                        numColumns={2}
                        removeClippedSubviews
                        windowSize={4}
                        initialNumToRender={10}
                        maxToRenderPerBatch={4}
                        style={styles.listStyle}
                        contentContainerStyle={styles.listContainer}
                        ItemSeparatorComponent={separator}
                        ListEmptyComponent={emptyList}
                        columnWrapperStyle={{
                            justifyContent: 'space-evenly'
                        }}
                    />
            }
        </View>
    )
}

export default Wishlist

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listStyle: {
        marginTop: ms(15)
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: ms(30)
    },
    separator: {
        marginTop: ms(15)
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    emptyImage: {
        width: '50%',
        height: 200
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black,
        marginTop: 15
    },
    subLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        marginTop: 8,
        width: '80%',
        textAlign: 'center'
    }
})