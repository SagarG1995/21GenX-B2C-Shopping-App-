import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { useAppSelector } from '../../../redux/store'
import CacheImage from '../../../shared/component/CacheImage'
import { fonts } from '../../../shared/constants/fonts'
import { useNavigation } from '@react-navigation/native'
import SearchBox from '../component/SearchBox'
import AlphabetList from '../../../shared/component/AlphabetList'
import { getAllBrandsForPage } from '../brandApi'

const Brands = () => {

    const navigation = useNavigation<any>()
    const { alphabeticBrands } = useAppSelector(s => s?.brand)
    const [copyBrands, setCopyBrands] = useState<any[]>(alphabeticBrands || [])

    const getBrands = useCallback(async () => {
        await getAllBrandsForPage()
    }, [])

    useEffect(() => {
        getBrands()
    }, [getBrands])

    useEffect(() => {
        setCopyBrands(alphabeticBrands || []);
    }, [alphabeticBrands]);


    const onPressLetter = (letter: any) => {
        if (letter === null) {
            setCopyBrands(alphabeticBrands)
            return
        }
        const item = alphabeticBrands.find((i: any) => i._id === letter);
        setCopyBrands(item ? [item] : [])
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <View style={styles.section}>
                <Text style={styles.title}>{item._id}</Text>
                {
                    item?.brands?.map((itm: any, idx: number) =>
                        <TouchableOpacity onPress={() => navigation.navigate('individualbrand', { brand_slug: itm?.slug })} style={styles.valueContainer} key={idx + ''}>
                            <CacheImage uri={itm?.brand_logo_url} style={styles.image} resizeMode="cover" />
                            <Text style={styles.value}>
                                {itm?.brand_name}
                            </Text>
                        </TouchableOpacity>
                    )
                }
            </View>
        )
    }, [navigation])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const empty = useCallback(() => <Text style={styles.emptyLabel}>No Brands Found</Text>, [])

    return (
        <View style={styles.container}>
            <Header />
            <SearchBox />
            <FlatList
                data={copyBrands}
                renderItem={renderItem}
                keyExtractor={(itm) => itm?._id}
                ItemSeparatorComponent={separator}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={empty}
            />
            <AlphabetList onPressLetter={onPressLetter} />
        </View>
    )
}

export default Brands

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listContainer: {
        flexGrow: 1,
        paddingBottom: 30,
        paddingHorizontal: 15
    },
    separator: {
        marginTop: 10
    },
    section: {
        // backgroundColor: 'red'
    },
    title: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.black
    },
    valueContainer: {
        paddingVertical: 7,
        flexDirection: 'row',
        alignItems: 'center'
    },
    value: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.black3,
        marginLeft: 5
    },
    image: {
        width: 24,
        height: 24,
        borderRadius: 24 / 2,
    },
    emptyLabel: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.black3,
        textAlign: 'center'
    }
})