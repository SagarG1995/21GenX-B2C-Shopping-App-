import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { getAllAwards } from '../awardApi'
import { useAppSelector } from '../../../redux/store'
import CacheImage from '../../../shared/component/CacheImage'
import { fonts } from '../../../shared/constants/fonts'
import { useNavigation } from '@react-navigation/native'
import SearchBox from '../component/SearchBox'
import AlphabetList from '../../../shared/component/AlphabetList'

const Awards = () => {

    const navigation = useNavigation<any>()
    const { alphabeticAwards } = useAppSelector(s => s?.award)

    const [copyAwards, setCopyAwards] = useState<any[]>(alphabeticAwards || [])

    const getAwards = useCallback(async () => {
        getAllAwards()
    }, [])

    useEffect(() => {
        getAwards()
    }, [getAwards])

    useEffect(() => {
        setCopyAwards(alphabeticAwards || []);
    }, [alphabeticAwards]);


    const onPressLetter = (letter: any) => {
        if (letter === null) {
            setCopyAwards(alphabeticAwards)
            return
        }
        const item = alphabeticAwards.find((i: any) => i._id === letter);
        setCopyAwards(item ? [item] : [])
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <View style={styles.section}>
                <Text style={styles.title}>{item._id}</Text>
                {
                    item?.awards?.map((itm: any, idx: number) =>
                        <TouchableOpacity onPress={() => navigation.navigate('productlist', { award_id: itm?._id, pageTitle: 'Shop by Awards', award_slug: itm?.slug })} style={styles.valueContainer} key={idx + ''}>
                            <CacheImage uri={itm?.image} style={styles.image} resizeMode="cover" />
                            <Text style={styles.value}>
                                {itm?.award_name}
                            </Text>
                        </TouchableOpacity>
                    )
                }
            </View>
        )
    }, [navigation])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    const empty = useCallback(() => <Text style={styles.emptyLabel}>No Awards Found</Text>, [])

    return (
        <View style={styles.container}>
            <Header />
            <SearchBox />
            <FlatList
                data={copyAwards}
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

export default Awards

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