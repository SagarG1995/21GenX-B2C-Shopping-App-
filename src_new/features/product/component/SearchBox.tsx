import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../../src/utils/variables'
import { icons } from '../../../shared/constants/icons'
import { useNavigation } from '@react-navigation/native'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setSearchValue } from '../../filter/filterSlice'

const SearchBox = () => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const { search } = useAppSelector(s => s?.filter)

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('search')}>
                <Image source={icons.search} style={styles.icon} resizeMode='contain' />
                <Text style={[styles.label, search && { color: colors.black }]} numberOfLines={2}>
                    {
                        search || 'Search with product, category...'
                    }
                </Text>
                {
                    search &&
                    <TouchableOpacity onPress={() => dispatch(setSearchValue(''))}>
                        <Image source={icons.cross2} resizeMode='contain' style={styles.icon} />
                    </TouchableOpacity>
                }
            </TouchableOpacity>
        </View>
    )
}

export default memo(SearchBox)

const styles = StyleSheet.create({
    container: {
        height: ms(40),
        marginVertical: ms(16),
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        marginHorizontal: ms(16),
        borderRadius: 8,
        alignItems: 'center',
        paddingHorizontal: 8,
        backgroundColor: colors.grey24
    },
    icon: {
        width: ms(20),
        height: ms(20)
    },
    label: {
        flex: 1,
        color: colors.grey28,
        fontSize: nf(12),
        fontFamily: fonts.regular,
        marginLeft: 10
    }
})