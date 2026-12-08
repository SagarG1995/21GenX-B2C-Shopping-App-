import { View, Text, StyleSheet, FlatList } from 'react-native'
import React, { FC, memo, useCallback, useEffect } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { getSaveForLaterList } from '../cartApi'
import SwipableSaveLaterCard from './SwipableSaveLaterCard'
import { useAppSelector } from '../../../redux/store'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'

interface SaveLaterInterface {
    isBuyNow?: boolean
}

const SaveLater: FC<SaveLaterInterface> = ({
    isBuyNow = false
}) => {
    const isLoggedIn = useIsLoggedIn()
    const { saveLaterProducts } = useAppSelector(state => state.cart)

    const getList = useCallback(async () => {
        await getSaveForLaterList()
    }, [])

    useEffect(() => {
        if (isLoggedIn)
            getList()
    }, [getList, isLoggedIn])


    const renderItem = useCallback(({ item }: any) => {
        return (
            <SwipableSaveLaterCard
                data={item}
                isBuyNow={isBuyNow}
            />
        )
    }, [isBuyNow])

    if (!saveLaterProducts?.length || !isLoggedIn) return null

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Saved For Later</Text>
            <FlatList
                data={saveLaterProducts}
                keyExtractor={(item) => item?._id}
                renderItem={renderItem}
                style={{
                    marginTop: 15
                }}
            />
        </View>
    )
}

export default memo(SaveLater)

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.black
    },
    content: {
        backgroundColor: colors.white,
        marginTop: 20,
        paddingHorizontal: 10,
        borderRadius: 8
    },
})