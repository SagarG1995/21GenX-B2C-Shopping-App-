import { View, Text, StyleSheet, FlatList, StyleProp, ViewStyle } from 'react-native'
import React, { FC, useCallback } from 'react'
import { colors } from '../constants/colors'
import { fonts } from '../constants/fonts'
import { ms } from '../constants/scale'
import ProductCard from './ProductCard'

interface HorizontalProductViewInterface {
    data?: any,
    listContainerStyle?: StyleProp<ViewStyle>,
    listStyle?: StyleProp<ViewStyle>,
    heading?: string
}

const HorizontalProductView: FC<HorizontalProductViewInterface> = ({
    data = [],
    listStyle,
    listContainerStyle,
    heading = ""
}) => {


    const renderItem = useCallback(({ item, _index }: any) =>
        <ProductCard
            data={item}
        />
        , [])

    const listHeaderComponent = useCallback(() => {
        if (!heading) { return null }
        return (
            <Text style={styles.heading}>{heading}</Text>
        )
    }, [heading])

    const separator = useCallback(() => <View style={styles.separator} />, [])

    return (
        <FlatList
            data={data}
            keyExtractor={(item, index) => item?._id ?? index + ''}
            renderItem={renderItem}
            horizontal
            ListHeaderComponent={listHeaderComponent}
            style={[styles.listStyle, listStyle]}
            contentContainerStyle={[styles.listContainer, listContainerStyle]}
            ItemSeparatorComponent={separator}
            windowSize={4}
            initialNumToRender={4}
            maxToRenderPerBatch={4}
            removeClippedSubviews
            showsHorizontalScrollIndicator={false}
        />
    )

}

export default HorizontalProductView

const styles = StyleSheet.create({
    listContainer: {
        flexGrow: 1,
        paddingVertical: ms(10),
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.black,
        marginBottom: 15
    },
    listStyle: {

    },
    separator: {
        marginRight: ms(16)
    }
})