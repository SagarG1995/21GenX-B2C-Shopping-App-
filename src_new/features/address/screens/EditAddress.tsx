import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import CustomInput from '../../../shared/component/CustomInput'
import { icons } from '../../../shared/constants/icons'
import { useNavigation, useRoute } from '@react-navigation/native'
import { ms, nf } from '../../../shared/constants/scale'
import AddressTypeSelection from '../component/AddressTypeSelection'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import CustomDropdown from '../../../shared/component/CustomDropdown'
import { statesInIndia } from '../../../shared/utils/state'
import { addAddress, editAddress, getAddressByPincode } from '../addressApi'
import { showToast } from '../../../shared/utils/toastConfig'
import { validateData } from '../validator'
import { recordClevertapEvent } from '../../../shared/clevertap/events'

const EditAddress = () => {

    const navigation = useNavigation<any>()
    const route = useRoute<any>()
    const addressData = route?.params?.addressData

    const [name, setName] = useState<any>(addressData?.name ?? '')
    const [deliveryInstruc, setDeliveryInstru] = useState<any>(addressData?.delevery_instruction ?? '')
    const [phoneNo, setPhoneNo] = useState(addressData?.mobile ?? '');
    const [pincode, setPincode] = useState(addressData?.pincode ?? '');
    const [address1, setAddress1] = useState(addressData?.area_address ?? '');
    const [address2, setAddress2] = useState(addressData?.house_address ?? '');
    const [landmark, setLandmark] = useState(addressData?.landmark ?? '');
    const [city, setCity] = useState(addressData?.city ?? '');
    const [selectedState, setSelectedState] = useState(addressData?.state ?? '');
    const [isDefault, setIsDefault] = useState(addressData?.isDefault ?? true)
    const [addressType, setAddressType] = useState(addressData?.addressType ?? 'Home')
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({
        name: '',
        phoneNo: '',
        pincode: '',
        address1: '',
        address2: '',
        landmark: '',
        city: '',
        state: '',
        addressType: '',
    });


    const getPincodeAddress = async () => {
        validateSingleField('pincode')
        if (!pincode) {
            return
        }
        setLoading(true)
        const res = await getAddressByPincode(pincode)
        setLoading(false)
        if (res.success) {
            setCity(res?.data?.data?.District)
            setSelectedState(res?.data?.data?.State)
        } else {
            showToast('error', res?.message)
        }
    }

    const onSubmit = async () => {

        const validation = validateData(
            name,
            phoneNo,
            pincode,
            address1,
            address2,
            landmark,
            city,
            selectedState,
            addressType,
        )
        setErrors(validation.errors);

        if (!validation.isValid) {
            return
        }

        const param = {
            'name': name,
            'mobile': phoneNo,
            'pincode': pincode,
            'house_address': address1,
            'area_address': address2,
            'landmark': landmark,
            'city': city,
            'state': selectedState,
            'country': 'India',
            'addressType': addressType,
            'delevery_instruction': deliveryInstruc,
            'isDefault': isDefault
        }

        if (addressData) {
            setLoading(true)
            const res = await editAddress(addressData?._id, param)
            setLoading(false)
            if (res.success) {
                recordClevertapEvent('address_edited')
                showToast('success', res?.message)
                navigation.goBack()
            }
        } else {
            setLoading(true)
            const res = await addAddress(param)
            setLoading(false)
            if (res?.success) {
                recordClevertapEvent('address_added')
                showToast('success', res?.message)
                navigation.goBack()
            } else {
                showToast('error', res?.message)
            }
        }
    }

    const validateSingleField = (field: keyof typeof errors) => {
        const validation = validateData(
            name,
            phoneNo,
            pincode,
            address1,
            address2,
            landmark,
            city,
            selectedState,
            addressType,
        );

        setErrors(prev => ({
            ...prev,
            [field]: validation.errors[field],
        }));
        // return !validation.errors[field];
    };

    return (
        <View style={styles.container}>
            <Header heading={addressData ? 'Edit Address' : 'Add Address'} />
            <KeyboardAwareScrollView
                contentContainerStyle={styles.scroll}
                keyboardShouldPersistTaps='handled'
            >
                <CustomInput
                    label='Full Name*'
                    value={name}
                    placeholder={'Full Name'}
                    containerStyle={styles.mt_15}
                    inputContainer={[errors?.name && styles.errorInput]}
                    onChangeText={setName}
                    onBlur={() => validateSingleField('name')}
                />
                {
                    errors?.name &&
                    <Text style={styles.errorLabel}>{errors?.name}</Text>
                }
                <CustomInput
                    label='Phone Number*'
                    value={phoneNo}
                    placeholder={'Phone Number'}
                    keyboardType={'phone-pad'}
                    maxLength={10}
                    containerStyle={styles.mt_15}
                    inputContainer={[errors?.phoneNo && styles.errorInput]}
                    onChangeText={setPhoneNo}
                    onBlur={() => validateSingleField('phoneNo')}
                />
                {
                    errors?.phoneNo &&
                    <Text style={styles.errorLabel}>{errors?.phoneNo}</Text>
                }
                {
                    loading &&
                    <ActivityIndicator color={colors.black} size={'small'} />
                }
                <CustomInput
                    label='Pincode*'
                    value={pincode}
                    maxLength={6}
                    keyboardType={'phone-pad'}
                    placeholder={'Pincode'}
                    containerStyle={styles.mt_15}
                    inputContainer={[errors?.pincode && styles.errorInput]}
                    onChangeText={setPincode}
                    onBlur={getPincodeAddress}
                />
                {
                    errors?.pincode &&
                    <Text style={styles.errorLabel}>{errors?.pincode}</Text>
                }
                <CustomInput
                    label='Locality*'
                    value={address1}
                    placeholder={'Locality'}
                    containerStyle={styles.mt_15}
                    inputContainer={[errors?.address1 && styles.errorInput]}
                    onChangeText={setAddress1}
                    onBlur={() => validateSingleField('address1')}
                />
                {
                    errors?.address1 &&
                    <Text style={styles.errorLabel}>{errors?.address1}</Text>
                }
                <CustomInput
                    label='Area or House Address*'
                    value={address2}
                    placeholder={'Area or House Address'}
                    containerStyle={styles.mt_15}
                    inputContainer={[errors?.address2 && styles.errorInput]}
                    onChangeText={setAddress2}
                    onBlur={() => validateSingleField('address2')}
                />
                {
                    errors?.address2 &&
                    <Text style={styles.errorLabel}>{errors?.address2}</Text>
                }
                <CustomInput
                    label='Landmark*'
                    value={landmark}
                    placeholder={'Landmark'}
                    containerStyle={styles.mt_15}
                    inputContainer={[errors?.landmark && styles.errorInput]}
                    onChangeText={setLandmark}
                    onBlur={() => validateSingleField('landmark')}
                />
                {
                    errors?.landmark &&
                    <Text style={styles.errorLabel}>{errors?.landmark}</Text>
                }

                <CustomInput
                    label='City*'
                    value={city}
                    placeholder={'City'}
                    containerStyle={styles.mt_15}
                    inputContainer={[errors?.city && styles.errorInput]}
                    onChangeText={setCity}
                    onBlur={() => validateSingleField('city')}
                />
                {
                    errors?.city &&
                    <Text style={styles.errorLabel}>{errors?.city}</Text>
                }
                <CustomDropdown
                    label='State*'
                    selectedValue={selectedState}
                    data={statesInIndia}
                    placeholder={'State'}
                    containerStyle={styles.mt_15}
                    onSelect={(item) => setSelectedState(item?.value)}
                />
                <CustomInput
                    label='Delivery Instructions (optional)'
                    value={deliveryInstruc}
                    placeholder={'Write Here...'}
                    multiline
                    numberOfLines={4}
                    containerStyle={styles.mt_15}
                    inputStyle={{
                        height: 128,
                        textAlignVertical: 'top',
                    }}
                    onChangeText={setDeliveryInstru}
                />
                <AddressTypeSelection
                    addressType={addressType}
                    onPress={(value) => setAddressType(value)}
                    containerStyle={styles.mt_15}
                />
                <TouchableOpacity style={[styles.row, { marginTop: 25 }]} onPress={() => setIsDefault(!isDefault)}>
                    <Image source={isDefault ? icons.checkboxactive : icons.checkboxinactive} style={styles.icon} resizeMode='contain' />
                    <Text style={styles.label}>Make This Your Default Address</Text>
                </TouchableOpacity>

            </KeyboardAwareScrollView>
            <View style={[styles.row, { gap: 15, paddingHorizontal: 15, paddingVertical: 20 }]}>
                <CustomButton
                    label='Cancel'
                    labelStyle={styles.cancelButtonLabel}
                    containerStyle={[styles.button, styles.cancelButton]}
                    onPress={() => navigation.goBack()}
                />
                <CustomButton
                    label='Save'
                    loading={loading}
                    containerStyle={styles.button}
                    onPress={onSubmit}
                />
            </View>
        </View>
    )
}

export default EditAddress

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white
    },
    scroll: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingBottom: ms(30)
    },
    mt_15: {
        marginTop: 15
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    icon: {
        width: 25,
        height: 25,
    },
    label: {
        fontSize: nf(14),
        fontFamily: fonts.regular,
        color: colors.black,
        marginLeft: 5
    },
    button: {
        // width: '45%',
        flex: 1
    },
    cancelButton: {
        backgroundColor: colors.bgcolor,
        borderWidth: 1,
        borderColor: colors.grey1
    },
    cancelButtonLabel: {
        color: colors.black
    },
    errorInput: {
        borderColor: colors.red1
    },
    errorLabel: {
        color: colors.red1,
        marginTop: 2
    }
})