import { View, StyleSheet, FlatList, } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { useAppSelector } from '../../../redux/store'
import { getAllBrands } from '../chatApi'
import Header from '../component/Header'
import BrandCard from '../component/BrandCard'
import { colors } from '../../../shared/constants/colors'

const ChatList = () => {

    const { brands } = useAppSelector((state: any) => state?.chat)

    const getBrands = useCallback(() => {
        getAllBrands().then(_res => { })
    }, [])

    useEffect(() => {
        getBrands()
    }, [getBrands])

    const renderItem = useCallback(({ item, _index }: any) => <BrandCard data={item} />, [])

    return (
        <View style={styles.container}>
            <Header />
            <FlatList
                data={brands}
                keyExtractor={(item, index) => index + ''}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    )
}

export default ChatList

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: 30
    },

})