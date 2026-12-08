import { View, Text, StyleSheet, TouchableOpacity, Image, Keyboard } from 'react-native'
import React, { useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import CacheImage from '../../../shared/component/CacheImage'
import { useAppSelector } from '../../../redux/store'
import { images } from '../../../shared/constants/images'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { fonts } from '../../../shared/constants/fonts'
import CustomInput from '../../../shared/component/CustomInput'
import CustomDropdown from '../../../shared/component/CustomDropdown'
import CustomCalender from '../../../shared/component/CustomCalender'
import { genders } from '../gender'
import CustomButton from '../../../shared/component/CustomButton'
import ImageCropPicker from 'react-native-image-crop-picker'
import { showToast } from '../../../shared/utils/toastConfig'
import { getMe, updateMe } from '../profileApi'
import moment from 'moment'
import EmailUpdateBottomSheet from '../component/EmailUpdateBottomSheet'
import PhoneUpdateBottomSheet from '../component/PhoneUpdateBottomSheet'
import { useNavigation } from '@react-navigation/native'

const EditProfile = () => {

    const navigation = useNavigation()
    const { me } = useAppSelector(state => state.profile)

    const [name, setName] = useState<string>(me?.name || '')
    const [selectedGender, setSelectedGender] = useState<string>(me?.gender || '');
    const [dob, setDOB] = useState(me?.dob || '')
    const [imageSrc, setImageSrc] = useState<any>(me?.avatar || null)
    const [loading, setLoading] = useState(false)
    const [showEditEmailModal, setShowEditEmailModal] = useState(false)
    const [showEditPhoneModal, setShowEditPhoneModal] = useState(false)

    const pickImage = () => {
        ImageCropPicker.openPicker({
            width: 300,
            height: 400,
            includeBase64: true
        }).then((image: any) => {
            setImageSrc(`data:${image.mime};base64,${image.data}`)
        }).catch(err => {
            console.log(err);
        })
    };

    const updateProfile = async () => {
        Keyboard.dismiss()
        const param = {
            'name': name,
            'gender': selectedGender ?? '',
            'dob': dob ? moment(dob).format('YYYY-MM-DD') : '',
            'avatar': imageSrc ?? ''
        }
        console.log(param);
        setLoading(true)
        const res = await updateMe(param)
        setLoading(false)
        if (res.success) {
            showToast('success', res?.message)
            getMe(true)
        } else {
            showToast('error', res?.message)
        }
    }

    return (
        <View style={styles.container}>
            <Header heading='Edit Profile' />
            <KeyboardAwareScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.profImageContainer}>
                    {
                        imageSrc ?
                            <CacheImage
                                uri={imageSrc}
                                resizeMode="cover"
                                style={styles.image}
                            />
                            :
                            <Image source={images.emptydp} style={[styles.image]} resizeMode='cover' />

                    }
                    <TouchableOpacity style={styles.cameraIconButton} onPress={pickImage}>
                        <Image
                            source={icons.cameralinear}
                            resizeMode="contain"
                            style={styles.cameraIcon}
                        />
                    </TouchableOpacity>
                </View>
                <Text style={styles.heading}>Basic Details</Text>
                <CustomInput
                    label="Name:"
                    value={name}
                    placeholder={'Your Name'}
                    containerStyle={styles.mt_15}
                    onChangeText={setName}
                />
                <View style={[styles.row, styles.mt_15, { gap: 15 }]}>
                    <CustomDropdown
                        label="Gender:"
                        selectedValue={selectedGender}
                        search={false}
                        placeholder={'Select gender'}
                        data={genders}
                        containerStyle={{
                            flex: 0.5,
                        }}
                        onSelect={(item) => setSelectedGender(item?.value)}
                    />
                    <CustomCalender
                        value={dob ?? ''}
                        label="DOB:"
                        placeholder={'dd-mm-yyyy'}
                        containerStyle={{
                            flex: 0.5,
                        }}
                        onChangeDate={setDOB}
                    />
                </View>
                <View style={[styles.row, styles.mt_15, { gap: 15 }]}>
                    <CustomButton
                        label='Cancel'
                        labelStyle={[styles.buttonLabel, styles.bButtonLabel]}
                        containerStyle={[styles.button, styles.wButton]}
                        onPress={() => navigation.goBack()}
                    />
                    <CustomButton
                        label='Save'
                        loading={loading}
                        labelStyle={styles.buttonLabel}
                        containerStyle={[styles.button]}
                        onPress={updateProfile}
                    />
                </View>
                <Text style={[styles.heading, styles.mt_25]}>Contact Details</Text>

                <CustomInput
                    label="Phone Number:"
                    value={me?.phone}
                    editable={false}
                    placeholder={'Your Phone Number'}
                    containerStyle={styles.mt_15}
                    onPressRightButton={() => setShowEditPhoneModal(true)}
                    rightIcon={<Image source={icons.penciledit} style={styles.icon} resizeMode='contain' />}
                />
                <CustomInput
                    label="Email Id:"
                    value={me?.email}
                    editable={false}
                    placeholder={'Your Email Id'}
                    containerStyle={styles.mt_15}
                    onPressRightButton={() => setShowEditEmailModal(true)}
                    rightIcon={<Image source={icons.penciledit} style={styles.icon} resizeMode='contain' />}
                />
            </KeyboardAwareScrollView>
            {
                showEditPhoneModal &&
                <PhoneUpdateBottomSheet onClose={() => setShowEditPhoneModal(false)} />
            }
            {
                showEditEmailModal &&
                <EmailUpdateBottomSheet onClose={() => setShowEditEmailModal(false)} />
            }
        </View>
    )
}

export default EditProfile

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    scroll: {
        flexGrow: 1,
        paddingTop: ms(15),
        paddingHorizontal: ms(15)
    },
    mt_15: {
        marginTop: 15
    },
    mt_25: {
        marginTop: 25
    },
    profImageContainer: {
        alignSelf: 'center',
    },
    image: {
        width: ms(80),
        height: ms(80),
        borderRadius: 100 / 2,
    },
    cameraIconButton: {
        position: 'absolute',
        zIndex: 9,
        bottom: 5,
        right: -0
    },
    cameraIcon: {
        width: 30,
        height: 30,
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.grey26,
        marginTop: ms(20)
    },
    button: {
        flex: 1,
        height: ms(37)
    },
    buttonLabel: {
        fontSize: nf(13)
    },
    wButton: {
        backgroundColor: colors.bgcolor,
        borderWidth: 1,
        borderColor: colors.grey1
    },
    bButtonLabel: {
        color: colors.black
    },
    icon: {
        width: 20,
        height: 20
    }
})