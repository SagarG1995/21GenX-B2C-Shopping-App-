import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import moment from 'moment'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setBulkSelectedProducts } from '../historySlice'
import { ms } from '../../../shared/constants/scale'
import ProductCard from './ProductCard'

interface HistoryProductListInterface {
    data?: any,
    showCheckBox?: boolean
}

const HistoryProductList: FC<HistoryProductListInterface> = ({
    data,
    showCheckBox = false
}) => {
    const dispatch = useAppDispatch()
    const { selectedProducts } = useAppSelector(state => state?.history)
    const [groupedSelected, setGroupSelected] = useState(false)

    const onGroupSelect = () => {
        let updatedSelectedIds: any = [];

        if (!groupedSelected) {
            data?.product_list.map((item: any,) => {
                updatedSelectedIds.push(item?._id)
            })
            setGroupSelected(true)
        } else {
            data?.product_list.map((item: any,) => {
                if (!selectedProducts.includes(item?._id)) {
                    updatedSelectedIds.push(item?._id)
                }
            })
            setGroupSelected(false)
        }
        dispatch(setBulkSelectedProducts(updatedSelectedIds))
        setGroupSelected(!groupedSelected)
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <ProductCard
                data={item}
                showCheckBox={showCheckBox}
            />
        )
    }, [showCheckBox])

     const separator = useCallback(() => <View style={styles.separator} />, [])

    if (!data) {
        return null
    }
    return (
        <View style={styles.container}>
            <View style={[styles.row,]}>
                {
                    showCheckBox &&
                    <TouchableOpacity onPress={onGroupSelect}>
                        <Image source={groupedSelected ? icons.tickactive : icons.radioinactive} style={{ width: 20, height: 20, marginRight: 6, }} resizeMode='contain' />
                    </TouchableOpacity>
                }
                <Text style={styles.heading}>{moment(data?.formattedDate).format("DD MMMM yy")}</Text>
            </View>
            <FlatList
                data={data?.product_list}
                renderItem={renderItem}
                keyExtractor={(item) => item?._id}
                numColumns={3}
                contentContainerStyle={{
                    flexGrow: 1,
                }}
                style={{
                    marginTop: 10
                }}
                columnWrapperStyle={{
                    gap: 15
                }}
                 ItemSeparatorComponent={separator}
            />
        </View>
    )
}

export default memo(HistoryProductList)

const styles = StyleSheet.create({
    container: {
        marginHorizontal: ms(15)
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    itemCheckboxContainer: {
        position: 'absolute',
        zIndex: 999,
        right: 8,
        top: 8,
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: 14,
        color: colors.black,
    },
     separator: {
        marginTop: ms(15)
    }

})