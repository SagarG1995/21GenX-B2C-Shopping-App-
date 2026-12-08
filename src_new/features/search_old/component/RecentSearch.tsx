import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import React, { memo, useCallback, useEffect, useState } from 'react'
import { getSearchHistory } from '../searchApi'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CacheImage from '../../../shared/component/CacheImage'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { useAppDispatch } from '../../../redux/store'
import { setRecentSearch } from '../searchSlice'
import { useNavigation } from '@react-navigation/native'
import { clearAllFilters, toggleFilterValue } from '../../filter/filterSlice'

const RecentSearch = () => {

    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const [data, setData] = useState<any[]>([])

    const getRecentSearch = useCallback(async () => {
        const res = await getSearchHistory('recent')
        if (res?.success) {
            setData(res?.data?.data?.[0]?.searches || [])
            dispatch(setRecentSearch(res?.data?.data?.[0]?.searches || []))
        }
    }, [dispatch])

    useEffect(() => {
        if (isLoggedIn)
            getRecentSearch()
    }, [isLoggedIn, getRecentSearch])


    const onPress = useCallback((d: any) => {
        if (d?.type === 'brand') {
            dispatch(clearAllFilters())
            dispatch(toggleFilterValue({ key: 'brand', value: d?.type_id }))
            navigation.navigate('allproduct')
        }

    }, [dispatch, navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity onPress={() => onPress(item)}>
                <CacheImage
                    uri={item?.imageUrl}
                    style={styles.image}
                    resizeMode='cover'
                />
            </TouchableOpacity>
        )
    }, [onPress])

    if (!data.length) return null
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Recent Search</Text>
            <FlatList
                data={data}
                keyExtractor={item => item?._id}
                renderItem={renderItem}
                showsHorizontalScrollIndicator={false}
                horizontal
                style={{
                    marginTop: 10
                }}
                contentContainerStyle={{
                    gap: 15
                }}
            />
        </View>
    )
}

export default memo(RecentSearch)

const styles = StyleSheet.create({
    container: {
        marginTop: 15
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(12),
        color: colors.black
    },
    image: {
        width: ms(SCREEN_WIDTH / 4.5),
        height: ms(SCREEN_WIDTH / 4.5),
        borderRadius: 10,
        backgroundColor: colors.white
    }
})