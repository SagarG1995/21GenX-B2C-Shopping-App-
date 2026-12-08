import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { FC, memo } from 'react'
import { fonts } from '../../../shared/constants/fonts';
import { nf } from '../../../shared/constants/scale';
import { colors } from '../../../shared/constants/colors';
import { icons } from '../../../shared/constants/icons';
import { addSuggestionHistory } from '../searchApi';
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn';
import { useAppDispatch } from '../../../redux/store';
import { useNavigation } from '@react-navigation/native';
import { recordClevertapEvent } from '../../../shared/clevertap/events';
import { clearSearchProductAllFilters, setSearchValue } from '../../filterSearch/filterSearchSlice';
import { setRecentSearch } from '../searchSlice';

interface SearchCard {
    data?: any
}

const SearchCard: FC<SearchCard> = ({
    data
}) => {

    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()

    const structureData = async () => {
        dispatch(clearSearchProductAllFilters())
        dispatch(setSearchValue(data?.name ?? data?.text));
        // dispatch(toggleSearchProductFilterValue({ key: 'brand', value: data.slug }));
        navigation.navigate('searchproductlist');
    }

    const onPressItem = async () => {
        if ((data?.type === 'brand' || data?.type === 'category' || data?.type === 'product' || data?.type === 'term' || data?.type) && isLoggedIn) {
            const param = {
                keyword: data?.name ?? data?.text ?? '',
                imageUrl: data?.image,
                type: data?.type,
                type_id: data?.type_id ?? ''
            }
            await addSuggestionHistory(param)
        }
        dispatch(setRecentSearch(data?.name ?? data?.text ?? ''))
        recordClevertapEvent('search_performed', { keyword: data?.name ?? data?.text, type: data?.type })
        structureData()
    }

    return (
        <TouchableOpacity onPress={onPressItem} style={styles.container}>
            {/* {
                data?.image &&
                <CacheImage uri={data?.image} style={styles.image} resizeMode='cover' />
            } */}

            {/* <Text style={styles.label} numberOfLines={1}>{data?.name}</Text> */}
            <Text style={styles.label} numberOfLines={1}>{data?.text}</Text>
            {
                data?.type === 'brand' &&
                <View style={styles.tagContainer}>
                    <Text style={styles.tagLabel}>Brand</Text>
                </View>
            }
            <Image source={icons.opennewoutline} resizeMode='contain' style={styles.icon} />
        </TouchableOpacity>
    )
}

export default memo(SearchCard)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 10,
        borderBottomColor: colors.grey36,
        borderBottomWidth: 1,
        flexDirection: 'row',
        alignItems: 'center'
    },
    image: {
        width: 30,
        height: 30,
        borderRadius: 20,
        marginRight: 10
    },
    label: {
        flex: 1,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    },
    icon: {
        width: 15,
        height: 15
    },
    tagContainer: {
        backgroundColor: colors.green1,
        paddingHorizontal: 5,
        paddingVertical: 2,
        borderRadius: 100,
        marginRight: 4
    },
    tagLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.white
    }
})