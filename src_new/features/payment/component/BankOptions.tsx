import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from 'react-native'
import React, { memo, useCallback, useMemo, useState } from 'react'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { useNavigation } from '@react-navigation/native'
import { setPaymentMode } from '../paymentSlice'
import CacheImage from '../../../shared/component/CacheImage'
import { relativebanksimages } from '../../../shared/constants/relativeImages'
import CustomDropdown from '../../../shared/component/CustomDropdown'
import { isNumber } from 'lodash'

const BankOptions = () => {
  const navigation = useNavigation()
  const dispatch = useAppDispatch()
  const { banks } = useAppSelector(state => state.payment)
  const [isOpen, setIsOpen] = useState(false)
  // console.log(banks);

  const dropDownBanks = useMemo(() => {
    return banks?.map(item => {
      return {
        label: item?.name,
        value: item?.code
      }
    })
  }, [banks])

  const onPressCard = useCallback((data: any) => {

    dispatch(setPaymentMode({
      mode: 'netbanking', data
    }))
    navigation.goBack()
  }, [dispatch, navigation])

  const onSelectDropdownOption = useCallback((data: any) => {
    dispatch(setPaymentMode({
      mode: 'netbanking', data: {
        code: data?.value,
        name: data?.label,
        method: 'netbanking'
      }
    }))
    navigation.goBack()
  }, [dispatch, navigation])

  const renderItem = useCallback(({ item }: any) => {
    return (
      <TouchableOpacity style={[styles.card, { marginTop: 0, backgroundColor: colors.bgcolor }]} onPress={() => onPressCard(item)}>
        {
          item?.icon ?
            isNumber(item.icon) ?
              <Image source={item.icon} resizeMode='contain' style={styles.wIcon} />
              :
              <CacheImage uri={item?.icon} resizeMode='contain' style={styles.wIcon} />
            :
            <View style={styles.rupeeIconContainer}>
              <Text style={[styles.rupee]}>₹</Text>
            </View>
        }
        <View style={styles.flex1}>
          <Text style={[styles.name]}>
            {item?.name}
            <Text style={styles.code}> ({item?.code})</Text>
          </Text>
        </View>
      </TouchableOpacity>
    )
  }, [onPressCard])

  const separator = useCallback(() => <View style={styles.separator} />, [])
  const emptyList = useCallback(() => <Text style={styles.label}>No Banks Found.</Text>, [])
  // console.log(banks);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.card} onPress={() => setIsOpen(!isOpen)}>
        <View style={styles.row}>
          <Image source={icons.bank} resizeMode='contain' style={styles.image} />
          <Text style={styles.label}>Net Banking</Text>
        </View>
        <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon, isOpen && { transform: [{ rotate: '90deg' }] }]} />
      </TouchableOpacity>
      {
        isOpen &&
        <View style={[styles.listContainer]}>
          <Text style={styles.subHeading}>Recommended Banks: </Text>
          <FlatList
            data={relativebanksimages}
            keyExtractor={(_, i) => i + ''}
            renderItem={renderItem}
            ItemSeparatorComponent={separator}
            ListEmptyComponent={emptyList}
            style={{
              marginTop: 10
            }}
          />
          <Text style={styles.subHeading}>Other Banks: </Text>
          <CustomDropdown
            data={dropDownBanks}
            placeholder='Select Banks'
            containerStyle={styles.mt_15}
            onSelect={onSelectDropdownOption}
          />
        </View>
      }
    </View>
  )
}

export default memo(BankOptions)

const styles = StyleSheet.create({
  container: {
    marginTop: ms(0)
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  flex1: {
    flex: 1,
    marginLeft: 10
  },
  mt_15: {
    marginTop: 15
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginTop: 10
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
      rotate: '270deg'
    }]
  },
  wIcon: {
    width: ms(20),
    height: ms(20),
    borderRadius: 10
  },
  image: {
    width: ms(22),
    height: ms(22)
  },
  listContainer: {
    paddingBottom: 10,
    paddingHorizontal: 15,
    backgroundColor: colors.white,
    borderRadius: 8,
  },
  subHeading: {
    fontFamily: fonts.medium,
    fontSize: nf(10),
    color: colors.grey23,
    marginTop: 10
  },
  separator: {
    marginTop: 8
  },
  rupeeIconContainer: {
    width: 25,
    height: 25,
    backgroundColor: colors.grey39,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  rupee: {
    fontFamily: fonts.bold,
    fontSize: nf(11),
    color: colors.black
  },
  name: {
    fontFamily: fonts.semiBold,
    fontSize: nf(11),
    color: colors.black,
    textTransform: 'uppercase'
  },
  code: {
    fontFamily: fonts.regular,
    fontSize: nf(10),
    color: colors.black,
  }
})