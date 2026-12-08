import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { FC, memo } from 'react'
import { fonts } from '../../../shared/constants/fonts';
import { nf } from '../../../shared/constants/scale';
import { colors } from '../../../shared/constants/colors';
import { icons } from '../../../shared/constants/icons';
import CacheImage from '../../../shared/component/CacheImage';
import { addSuggestionHistory } from '../searchApi';
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn';
import { useAppDispatch } from '../../../redux/store';
import { clearAllFilters, setSearchValue, toggleFilterValue } from '../../filter/filterSlice';
import { useNavigation } from '@react-navigation/native';
import { recordClevertapEvent } from '../../../shared/clevertap/events';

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
        // console.log(data);

        switch (data?.type) {
            case 'brand':
                dispatch(clearAllFilters())
                dispatch(setSearchValue(''));
                dispatch(toggleFilterValue({ key: 'brand', value: data.slug }));
                navigation.navigate('allproduct');
                break;

            case 'category':
                dispatch(clearAllFilters())
                dispatch(setSearchValue(''));
                dispatch(toggleFilterValue({ key: 'category', value: data.slug }));
                navigation.navigate('allproduct');
                break;

            case 'product':
                dispatch(clearAllFilters())
                dispatch(setSearchValue(''));
                dispatch(setSearchValue(data?.name));
                navigation.navigate('allproduct');
                break;
        }
    }

    const onPressItem = async () => {

        if ((data?.type === 'brand' || data?.type === 'category' || data?.type === 'product') && isLoggedIn) {
            const param = {
                keyword: data?.name ?? '',
                imageUrl: data?.image,
                type: data?.type,
                type_id: data?.type_id ?? ''
            }
            await addSuggestionHistory(param)
        }
        recordClevertapEvent('search_performed', { keyword: data?.name, type: data?.type })
        structureData()
    }

    return (
        <TouchableOpacity onPress={onPressItem} style={styles.container}>
            {
                data?.image &&
                <CacheImage uri={data?.image} style={styles.image} resizeMode='cover' />
            }

            <Text style={styles.label} numberOfLines={1}>{data?.name}</Text>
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
        borderBottomColor: colors.grey1,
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