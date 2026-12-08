import { View, StyleSheet, FlatList } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Header from '../component/Header'
import { colors } from '../../../shared/constants/colors'
import { deleteAddress, getAddressList } from '../addressApi'
import { useAppSelector } from '../../../redux/store'
import AddressCard from '../component/AddressCard'
import { ms, nf } from '../../../shared/constants/scale'
import EmptyPage from '../../../shared/component/EmptyPage'
import CustomButton from '../../../shared/component/CustomButton'
import { useNavigation } from '@react-navigation/native'
import DeleteConfirmationBottomSheet from '../../../shared/component/DeleteConfirmationBottomSheet'
import { showToast } from '../../../shared/utils/toastConfig'
import DeleteDefaultAddressBottomSheet from '../component/DeleteDefaultAddressBottomSheet'

const Address = () => {

    const navigation = useNavigation<any>()
    const { address, defaultAddress } = useAppSelector(state => state?.address)
    const [showModal, setShowModal] = useState(false)
    const [addressId, setAddressId] = useState('')

    const prevScreen = useMemo(() => {
        const state = navigation.getState();

        if (!state || state.index <= 0) {
            return '';
        }

        return state.routes[state.index - 1]?.name ?? '';
    }, [navigation]);

    const getAddress = useCallback(async () => {
        await getAddressList()
    }, [])

    useEffect(() => {
        getAddress()
    }, [getAddress])

    const onDelete = async () => {
        const res = await deleteAddress(addressId)
        if (res?.success) {
            showToast("success", "Successfully Deleted!!!")
        }
    }

    const onPressDelete = (a: string) => {
        setAddressId(a)
        setShowModal(true)
    }

    const renderItem = useCallback(({ item }: any) => {
        return (
            <AddressCard
                data={item}
                showActionButton
                canGoBack={prevScreen === 'checkout'}
                screen={prevScreen}
                onDelete={onPressDelete}
            />
        )
    }, [prevScreen])

    const emptyList = useCallback(() => <EmptyPage page='address' />, [])
    const separator = useCallback(() => <View style={styles.separator} />, [])

    return (
        <View style={styles.container}>
            <Header />

            <CustomButton
                label='+ Add New Address'
                containerStyle={styles.button}
                labelStyle={styles.buttonLabel}
                onPress={() => navigation.navigate('editaddress')}
            />

            <FlatList
                data={address}
                keyExtractor={(item) => item?._id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={emptyList}
                ItemSeparatorComponent={separator}
            />

            {
                showModal ?
                    (defaultAddress?._id === addressId) ?
                        <DeleteDefaultAddressBottomSheet onSure={onDelete} onCancel={() => setShowModal(false)} />
                        :
                        <DeleteConfirmationBottomSheet type={'address-delete'} onCancel={() => setShowModal(false)} onSure={onDelete} />
                    :
                    null
            }

        </View>
    )
}

export default Address

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listContainer: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingBottom: ms(30)
    },
    button: {
        alignSelf: 'center',
        width: '90%',
        height: 35,
        backgroundColor: colors.black,
        marginVertical: 20
    },
    buttonLabel: {
        fontSize: nf(12)
    },
    separator: {
        marginTop: ms(15)
    }
})