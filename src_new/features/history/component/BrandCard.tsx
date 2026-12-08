import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import CacheImage from '../../../shared/component/CacheImage'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { nf } from '../../../shared/constants/scale'
import { useNavigation } from '@react-navigation/native'
import { setSelectedBrands } from '../historySlice'

interface BrandCardInterface {
    data?: any
    showCheckBox?: boolean
}

const BrandCard: FC<BrandCardInterface> = ({
    data,
    showCheckBox = false
}) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const { selectedBrands } = useAppSelector(state => state?.history)
    // console.log('selectedBrands ', selectedBrands);

    const onSelectBrand = () => {
        // let updatedSelectedIds;
        // if (selectedBrands.includes(data?._id)) {
        //     updatedSelectedIds = selectedBrands.filter(
        //         (selectedId: any) => selectedId !== data?._id,
        //     );
        // } else {
        //     updatedSelectedIds = [...selectedBrands, data?._id];
        // }
        dispatch(setSelectedBrands(data?._id))
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <TouchableOpacity style={styles.imageContainer} onPress={() => navigation.navigate("productdetails", { product_id: item?._id })}>
                <CacheImage
                    uri={item?.images}
                    style={styles.image}
                    resizeMode='cover'
                />
            </TouchableOpacity>
        )
    }, [navigation])

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.header} onPress={onSelectBrand}>
                {
                    showCheckBox &&
                    <View style={{ marginRight: 10 }} >
                        <Image source={(selectedBrands.includes(data?._id)) ? icons.radioactive : icons.radioinactive} style={{ width: 17, height: 17 }} resizeMode='contain' />
                    </View>
                }
                <CacheImage uri={data?.brand_logo} style={styles.brandLogo} resizeMode='contain' />
                <Text style={styles.text1}>  {data?.brand_name}</Text>
            </TouchableOpacity>
            <FlatList
                data={data?.products}
                keyExtractor={(item) => item?._id}
                renderItem={renderItem}
                numColumns={3}
                columnWrapperStyle={{
                    gap: 15
                }}
                style={{
                    marginTop: 10
                }}
            />
        </View>
    )
}

export default memo(BrandCard)

const styles = StyleSheet.create({
    container: {
        // marginTop: 15
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'space-between'
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    brandLogo: {
        width: 25,
        height: 25,
        borderColor: colors.grey22,
        borderWidth: 1,
        borderRadius: 35 / 2
    },
    text1: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.black
    },
    imageContainer: {
        width: 100,
        height: 100,
        borderRadius: 10,
        overflow: 'hidden'
    },
    image: {
        width: '100%',
        height: '100%',
    }
})