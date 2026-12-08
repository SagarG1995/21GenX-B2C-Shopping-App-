import { View, StyleSheet, FlatList, Text } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Header from '../component/Header'
import SearchBox from '../component/SearchBox'
import { colors } from '../../../shared/constants/colors'
import RecentSearch from '../component/RecentSearch'
import { ms, nf } from '../../../shared/constants/scale'
import { debounce } from 'lodash'
import { getSearchSuggestion2 } from '../searchApi'
import SearchCard from '../component/SearchCard'
import SearchSkeleton from '../../../shared/skeleton/SearchSkeleton'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import EmptyPage from '../../../shared/component/EmptyPage'
import { useNavigation } from '@react-navigation/native'
import TrendingWeekly from '../component/TrendingWeekly'
import TrendingSearch from '../component/TrendingSearch'
import { fonts } from '../../../shared/constants/fonts'
import { clearSearchProductAllFilters, setSearchValue } from '../../filterSearch/filterSearchSlice'

const Search = () => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const { recentSearch, trendingSearch, weeklyTrending } = useAppSelector(s => s?.search)
    const [suggession, setSuggession] = useState<any[]>([])
    const [searchText, setSearchText] = useState('')
    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)

    const getSuggestion = useCallback(async (query: any) => {
        if (query.length === 0) {
            setSearched(false)
            return
        }
        setLoading(true)
        setSearched(false)
        const res = await getSearchSuggestion2(query)
        setLoading(false)
        setSearched(true)
        if (res?.success) {
            setSuggession(res?.data?.suggestions || [])
        } else {
            setSuggession([])
        }
    }, [])

    const debounceCall = useMemo(
        () => debounce(getSuggestion, 500),
        [getSuggestion],
    );

    useEffect(() => {
        if (searchText?.length === 0) {
            setSearched(false)
            setSuggession([])
            return
        }
        debounceCall(searchText)
        return () => {
            debounceCall.cancel();
        };
    }, [searchText, debounceCall])

    const onSubmitEditing = useCallback((e: string) => {
        dispatch(clearSearchProductAllFilters())
        dispatch(setSearchValue(e))
        navigation.navigate('searchproductlist')
    }, [dispatch, navigation])

    const header = useCallback(() => {
        if (searchText) return null
        return (
            <>
                <RecentSearch />
                <TrendingSearch />
                <TrendingWeekly />
            </>
        )
    }, [searchText])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <SearchCard data={item} />
        )
    }, [])

    const empty = useCallback(() => {
        if (searched && !loading && searchText.length > 0 && suggession.length === 0) {
            return (
                <Text style={styles.noLabel}>No suggestions found.</Text>
            )
        }
        if (!loading && searchText.length === 0 && recentSearch?.length === 0 && trendingSearch?.length === 0 && weeklyTrending?.length === 0) {
            return (
                <EmptyPage page="search" />
            )
        }
    }, [loading, searched, searchText, recentSearch, trendingSearch, weeklyTrending, suggession])

    return (
        <View style={styles.container}>
            <Header />
            <SearchBox value={searchText} onChangeText={setSearchText} onSubmitEditing={onSubmitEditing} />
            {
                loading ?
                    <SearchSkeleton />
                    :
                    <FlatList
                        data={suggession}
                        keyExtractor={item => item?.name ?? item?.text ?? item?.slug}
                        renderItem={renderItem}
                        ListHeaderComponent={header}
                        contentContainerStyle={styles.listContainer}
                        ListEmptyComponent={empty}
                    />
            }
        </View>
    )
}

export default Search

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white
    },
    listContainer: {
        flexGrow: 1,
        backgroundColor: colors.bgcolor,
        paddingHorizontal: ms(15),
        paddingBottom: ms(30)
    },
    noLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(13),
        color: colors.black,
        textAlign: 'center',
        marginTop: 10
    }
})