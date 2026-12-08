import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { memo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { images } from '../../../shared/constants/images'
import CustomButton from '../../../shared/component/CustomButton'
import CustomInput from '../../../shared/component/CustomInput'
import { showToast } from '../../../shared/utils/toastConfig'
import { messageUs } from '../profileApi'
import { isArray } from 'lodash'
import { icons } from '../../../shared/constants/icons'
import { nf } from '../../../shared/constants/scale'

const ContactUsForm = () => {

    const [name, setName] = useState<string>("")
    const [phone, setPhone] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [subject, setSubject] = useState<string>("")
    const [message, setMessage] = useState<string>("")
    const [loading, setLoading] = useState(false)
    const [isChecked, setIsChecked] = useState(false)

    const sendMessage = async () => {
        if (name === "") {
            showToast("error", "Please enter your name")
            return
        }
        if (phone === "") {
            showToast("error", "Please enter your phone")
            return
        }
        if (subject === "") {
            showToast("error", "Please enter your subject")
            return
        }
        if (message === "") {
            showToast("error", "Please enter your message")
            return
        }
        const param = {
            "email": email,
            "message": message,
            "name": name,
            "phone": phone,
            "subject": subject
        }
        setLoading(true)
        const res = await messageUs(param)
        setLoading(false)
        // console.log(res);

        if (res?.success) {
            showToast('success', res?.message)
        } else {
            const msgArry = isArray(res?.data?.message)
            showToast('error', msgArry ? res?.message[0]?.message : res?.message)
        }
    }


    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.heading}>Get in touch</Text>
                <Text style={styles.subHeading}>Our friendly team would love to hear from you.</Text>
                <Image source={images.lettersend} style={styles.letterICon} resizeMode='contain' />
            </View>
            <CustomInput
                label='Name'
                // errMessage={err?.name}
                value={name}
                placeholder={"Enter Your Name"}
                containerStyle={{
                    marginTop: 15,
                }}
                onChangeText={(e) => setName(e)}
            />
            <CustomInput
                value={phone}
                label='Phone Number'
                maxLength={13}
                keyboardType={"number-pad"}
                placeholder='Enter Your Phone Number'
                onChangeText={(e) => setPhone(e)}
                containerStyle={{
                    marginTop: 15,
                }}
            />

            <CustomInput
                value={email}
                label='Email id'
                maxLength={13}
                keyboardType='email-address'
                placeholder='Enter Your Email id'
                onChangeText={(e) => setEmail(e)}
                containerStyle={{
                    marginTop: 15,
                }}
            />

            <CustomInput
                value={subject}
                label='Subject'
                maxLength={13}
                placeholder='Enter Your Subject'
                onChangeText={(e) => setSubject(e)}
                containerStyle={{
                    marginTop: 15,
                }}
            />

            <CustomInput
                value={message}
                multiline
                numberOfLines={4}
                label='Message'
                maxLength={13}
                placeholder='Enter Your Message'
                onChangeText={(e) => setMessage(e)}
                containerStyle={{
                    marginTop: 15,
                }}
                inputStyle={{
                    height: 128,
                    textAlignVertical: 'top',
                }}
            />

            <TouchableOpacity style={[styles.row, { marginTop: 10 }]} onPress={() => setIsChecked(prev => !prev)}>
                <Image source={isChecked ? icons.checkboxactive : icons.checkboxinactive} style={styles.icon} resizeMode='contain' />
                <Text style={styles.info}> I hereby authorise to send notification via SMS, E-mail, RCS and others as per Terms of Service & Privacy Policy.
                </Text>
            </TouchableOpacity>

            <CustomButton
                label='Send Message'
                containerStyle={{ width: "90%", marginLeft: 10, height: 38, marginTop: 20, borderRadius: 40, }}
                onPress={sendMessage}
                loading={loading}
                disabled={!isChecked}
            />

            <Image source={images.lettersend2} style={styles.letterICon2} resizeMode='contain' />

        </View >
    )
}

export default memo(ContactUsForm)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        marginTop: 20,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 15,
        paddingBottom: 80
    },
    row: {
        flexDirection: 'row',
        // alignItems: 'center'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 20,
        color: colors.black
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.grey20,
        marginTop: 5
    },
    letterICon: {
        width: 100,
        height: 100,
        // backgroundColor: 'red',
        position: 'absolute',
        right: 0,
        top: -10
    },
    letterICon2: {
        width: 150,
        height: 100,
        alignSelf: 'center',
        position: 'absolute',
        left: '50%',
        transform: [{
            translateX: -100
        }],
        bottom: -10,
        // backgroundColor: 'red',
    },
    icon: {
        width: 20,
        height: 20
    },
    info: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    }
})