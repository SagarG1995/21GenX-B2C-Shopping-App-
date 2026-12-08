import { View, Text, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import AddressCard from '../../address/component/AddressCard'
import { useNavigation } from '@react-navigation/native'
import { useAppSelector } from '../../../redux/store'
import CustomButton from '../../../shared/component/CustomButton'
import { icons } from '../../../shared/constants/icons'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'

const DeliveryCard = () => {

    const navigation = useNavigation<any>()
    const isLoggedIn = useIsLoggedIn()
    const { defaultAddress, address } = useAppSelector(state => state?.address)

    if (!isLoggedIn) return null
    return (
        <View style={styles.container}>
            <View style={styles.rowBtw}>
                <Text style={styles.label}>Deliver to</Text>
                {
                    defaultAddress?._id &&
                    <Text style={styles.buttonLabel} onPress={() => navigation.navigate('address')}>Change</Text>
                }
            </View>
            {
                defaultAddress?._id ?
                    <AddressCard
                        data={defaultAddress}
                        containerStyle={{
                            marginTop: 8
                        }}
                    />
                    :
                    <View style={styles.info}>
                        <Text style={styles.infoLabel}>Add Your Shipping Address</Text>
                        <CustomButton
                            image={icons.locationwhite}
                            imageStyle={styles.icon}
                            label='Add Address'
                            labelStyle={{
                                fontSize: 10,
                            }}
                            containerStyle={styles.button}
                            onPress={() => address?.length > 0 ? navigation.navigate('address') : navigation.navigate('editaddress')}
                        />
                    </View>
            }
        </View>
    )
}

export default memo(DeliveryCard)

const styles = StyleSheet.create({
    container: {
        marginBottom: ms(20)
    },
    rowBtw: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    label: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.black
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black,
        textDecorationLine: 'underline'
    },
    info: {
        backgroundColor: colors.white,
        padding: 10,
        marginTop: 10,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    infoLabel: {
        fontFamily: fonts.medium,
        fontSize: nf(10),
        color: colors.red1,
    },
    icon: {
        width: 15,
        height: 15
    },
    button: {
        height: 30,
        width: '35%',
        alignSelf: 'flex-end',
    }
})