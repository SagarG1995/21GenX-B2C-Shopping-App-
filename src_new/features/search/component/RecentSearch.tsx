import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { memo, useCallback } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { useNavigation } from '@react-navigation/native'
import { icons } from '../../../shared/constants/icons'
import { clearSearchProductAllFilters, setSearchValue } from '../../filterSearch/filterSearchSlice'
import { deleteRecentSearch } from '../searchSlice'

const RecentSearch = () => {

    const { recentSearch } = useAppSelector(s => s?.search)
    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()

    // console.log(recentSearch);


    const onPress = useCallback((d: any) => {
        dispatch(clearSearchProductAllFilters())
        dispatch(setSearchValue(d))
        navigation.navigate('searchproductlist')
    }, [dispatch, navigation])

    const onPressDelete = useCallback((d: any) => {
        dispatch(deleteRecentSearch(d))
    }, [dispatch])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.tagContainer} onPress={() => onPress(item)}>
                <Text style={styles.label}>{item}</Text>
                <TouchableOpacity onPress={() => onPressDelete(item)}>
                    <Image source={icons.cross3} style={styles.icon} resizeMode='contain' />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }, [onPress, onPressDelete])


    if (!recentSearch.length) return null
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Recent Searches</Text>
            <FlatList
                data={recentSearch}
                keyExtractor={item => item}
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
        color: colors.black,
        textTransform: 'uppercase'
    },
    image: {
        width: ms(SCREEN_WIDTH / 4.5),
        height: ms(SCREEN_WIDTH / 4.5),
        borderRadius: 10,
        backgroundColor: colors.white
    },
    tagContainer: {
        paddingHorizontal: 15,
        borderColor: colors.grey1,
        borderWidth: 1,
        borderRadius: 50,
        paddingVertical: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(13),
        color: colors.black,
        textTransform: 'capitalize'
    },
    icon: {
        width: 17,
        height: 17,
        // backgroundColor: 'red'
    }
})