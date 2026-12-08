import { View, Text, TouchableOpacity, Image, StyleSheet, FlatList } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { icons } from '../../../shared/constants/icons'
import moment from 'moment'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import BrandCard from './BrandCard'
import { setBulkSelectedBrands } from '../historySlice'


interface HistoryBrandListInterface {
    data?: any,
    showCheckBox?: boolean
}

const HistoryBrandList: FC<HistoryBrandListInterface> = ({
    data,
    showCheckBox = false
}) => {

    const dispatch = useAppDispatch()
    const { selectedBrands } = useAppSelector(state => state?.history)
    const [groupedSelected, setGroupSelected] = useState(false)

    const onGroupSelect = () => {
        let updatedSelectedIds: any = [];

        if (!groupedSelected) {
            data?.brand_list.map((item: any) => {
                updatedSelectedIds.push(item?._id)
            })
            setGroupSelected(true)
        } else {
            data?.brand_list.map((item: any) => {
                if (!selectedBrands.includes(item?._id)) {
                    updatedSelectedIds.push(item?._id)
                }
            })
            setGroupSelected(false)
        }
        dispatch(setBulkSelectedBrands(updatedSelectedIds))
        setGroupSelected(!groupedSelected)
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <BrandCard
                data={item}
                showCheckBox={showCheckBox}
            />
        )
    }, [showCheckBox])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    return (
        <View style={styles.container}>
            <View style={[styles.row]}>
                {
                    showCheckBox &&
                    <TouchableOpacity onPress={onGroupSelect} >
                        <Image source={groupedSelected ? icons.tickactive : icons.radioinactive} style={{ width: 20, height: 20, marginRight: 6, }} resizeMode='contain' />
                    </TouchableOpacity>
                }
                <Text style={styles.heading}>{moment(data?.formattedDate).format("DD MMMM yy")}</Text>
            </View>
            <FlatList
                data={data?.brand_list}
                renderItem={renderItem}
                keyExtractor={(item) => item?._id}
                ItemSeparatorComponent={separator}
                contentContainerStyle={{
                    flexGrow: 1,
                }}
                style={{
                    marginTop: 10
                }}
            />
        </View>
    )
}

export default memo(HistoryBrandList)


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 15,
        marginTop: 15
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: 14,
        color: colors.black,
    },
    separator: {
        marginTop: 15
    }
})