import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { memo, useCallback, useEffect } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { getTrendingSearchs } from '../searchApi'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { useNavigation } from '@react-navigation/native'
import { clearSearchProductAllFilters, setSearchValue } from '../../filterSearch/filterSearchSlice'

const TrendingSearch = () => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const { trendingSearch } = useAppSelector(s => s?.search)


    const getTrendings = useCallback(async () => {
        await getTrendingSearchs()
    }, [])

    useEffect(() => {
        getTrendings()
    }, [getTrendings])

    const onPress = useCallback((d: any) => {
        dispatch(clearSearchProductAllFilters())
        dispatch(setSearchValue(d?.name))
        navigation.navigate('searchproductlist')
    }, [dispatch, navigation])


    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.tagContainer} onPress={() => onPress(item)}>
                <Text style={styles.label}>{item?.name}</Text>
                <TouchableOpacity>
                    <Image source={icons.opennewoutline} style={styles.icon} resizeMode='contain' />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }, [onPress])

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Trending Searches</Text>
            <FlatList
                data={trendingSearch}
                keyExtractor={item => item?._id}
                renderItem={renderItem}
                style={{
                    marginTop: 4
                }}
            />
        </View>
    )
}

export default memo(TrendingSearch)

const styles = StyleSheet.create({
    container: {
        marginTop: 25
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.black,
        textTransform: 'uppercase'
    },
    tagContainer: {
        borderBottomColor: colors.grey36,
        borderBottomWidth: 1,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        flex: 1,
        fontFamily: fonts.regular,
        fontSize: nf(13),
        color: colors.black,
        textTransform: 'capitalize'
    },
    icon: {
        width: 17,
        height: 17,
    }
})