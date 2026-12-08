import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { memo, useCallback } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import CacheImage from '../../../shared/component/CacheImage'
import { icons } from '../../../shared/constants/icons'
import { setPaymentMode } from '../paymentSlice'
import { useNavigation } from '@react-navigation/native'

const Recommended = () => {
    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    const { upiApps } = useAppSelector(state => state?.payment)

    const onPressCard = useCallback((data: any) => {
        dispatch(setPaymentMode({
            mode: 'upi', data
        }))
        navigation.goBack()
    }, [dispatch, navigation])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.card} onPress={() => onPressCard(item)}>
                <View style={styles.row}>
                    {/* <Image
                        source={item?.image}
                        style={styles.image}
                        resizeMode='contain'
                    /> */}
                    <CacheImage
                        uri={item?.image}
                        style={styles.image}
                        resizeMode='contain'
                    />
                    <Text style={styles.label}>{item?.name}</Text>
                </View>
                <Image source={icons.arrowleft} resizeMode='contain' style={styles.icon} />
            </TouchableOpacity>
        )
    }, [onPressCard])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    if (!upiApps?.length) return null
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Recommended</Text>
            <FlatList
                data={upiApps}
                keyExtractor={(_, i) => i + ''}
                renderItem={renderItem}
                style={{
                    marginTop: 10
                }}
                ItemSeparatorComponent={separator}
            />
        </View>
    )
}

export default memo(Recommended)

const styles = StyleSheet.create({
    container: {

    },
    heading: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.grey23
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        backgroundColor: colors.white,
        borderRadius: 8,
        paddingHorizontal: 15
    },
    image: {
        width: ms(25),
        height: ms(25)
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.black,
        marginLeft: 8
    },
    icon: {
        width: ms(20),
        height: ms(20),
        transform: [{
            rotate: '180deg'
        }]
    },
    separator: {
        marginTop: 8
    }
})