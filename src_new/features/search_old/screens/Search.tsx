import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Header from '../component/Header'
import SearchBox from '../component/SearchBox'
import { colors } from '../../../shared/constants/colors'
import RecentSearch from '../component/RecentSearch'
import { ms } from '../../../shared/constants/scale'
import PopularBrands from '../component/PopularBrands'
import RecentVisitedProducts from '../component/RecentVisitedProducts'
import { debounce } from 'lodash'
import { getSearchSuggestion } from '../searchApi'
import SearchCard from '../component/SearchCard'
import SearchSkeleton from '../../../shared/skeleton/SearchSkeleton'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import EmptyPage from '../../../shared/component/EmptyPage'
import { clearAllFilters, setSearchValue } from '../../filter/filterSlice'
import { useNavigation } from '@react-navigation/native'

const Search = () => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const { recentSearch, popularBrands, recentVisitedProducts } = useAppSelector(s => s?.search)
    const [suggession, setSuggession] = useState<any[]>([])
    const [searchText, setSearchText] = useState('')
    const [loading, setLoading] = useState(false)

    const getSuggestion = useCallback(async (query: any) => {
        if (query.length === 0) {
            return
        }
        setLoading(true)
        const res = await getSearchSuggestion(query)
        setLoading(false)
        if (res?.success) {
            setSuggession(res?.data?.response || [])
        }
    }, [])

    const debounceCall = useMemo(
        () => debounce(getSuggestion, 500),
        [getSuggestion],
    );

    useEffect(() => {
        if (searchText?.length === 0) {
            setSuggession([])
            return
        }
        debounceCall(searchText)
        return () => {
            debounceCall.cancel();
        };
    }, [searchText, debounceCall])

    const onSubmitEditing = useCallback((e: string) => {
        dispatch(clearAllFilters())
        dispatch(setSearchValue(e));
        navigation.navigate('allproduct');
    }, [dispatch, navigation])

    const header = useCallback(() => {
        if (searchText) return null
        return (
            <>
                <RecentSearch />
                <PopularBrands />
                <RecentVisitedProducts />
            </>
        )
    }, [searchText])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <SearchCard data={item} />
        )
    }, [])

    const empty = useCallback(() => {
        if (!loading && searchText.length === 0 && recentSearch?.length === 0 && popularBrands?.length === 0 && recentVisitedProducts?.length === 0) {
            return (
                <EmptyPage page="search" />
            )
        }
    }, [loading, searchText, recentSearch, popularBrands, recentVisitedProducts])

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
                        keyExtractor={item => item?.name}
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
    }
})