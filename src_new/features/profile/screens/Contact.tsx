import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { colors } from '../../../shared/constants/colors'
import Header from '../component/Header'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import ContactUsForm from '../component/ContactUsForm'
import ContactDetails from '../component/ContactDetails'

const Contact = () => {
    return (
        <View style={styles.container}>
            <Header heading='Contact Us' />
            <KeyboardAwareScrollView contentContainerStyle={styles.scroll}>
                <Text style={styles.heading}>21GenX Help Center</Text>
                <Text style={styles.subHeading} >For personalized assistance, our dedicated support team is just a call away. Reach out to our Help Centre support professionals for prompt and efficient resolution of any concerns. Share this resource with your friends and family to ensure they receive the same level of support.</Text>
                <ContactUsForm />
                <ContactDetails />
            </KeyboardAwareScrollView>
        </View>
    )
}

export default Contact

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor,
    },
    scroll: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingTop: ms(15),
        paddingBottom: ms(30)
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(20),
        color: colors.black
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        lineHeight: 18,
        color: colors.grey26,
        marginTop: 5
    }
})