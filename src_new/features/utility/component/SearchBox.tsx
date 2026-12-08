import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../../src/utils/variables'
import { icons } from '../../../shared/constants/icons'
import { useNavigation } from '@react-navigation/native'

const SearchBox = () => {
    const navigation = useNavigation<any>()
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('search')}>
                <Image source={icons.search} style={styles.icon} resizeMode='contain' />
                <Text style={styles.label}>Search with product, category...</Text>
            </TouchableOpacity>
        </View>
    )
}

export default memo(SearchBox)

const styles = StyleSheet.create({
    container: {
        height: ms(40),
        marginTop: ms(16),
        marginBottom: ms(10)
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
        color: colors.grey28,
        fontSize: nf(12),
        fontFamily: fonts.regular,
        marginLeft: 10
    }
})