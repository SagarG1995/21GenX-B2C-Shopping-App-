import React, { FC, memo } from 'react';
import { Text, StyleSheet, View, Linking } from 'react-native';
import { fonts } from '../../../shared/constants/fonts';
import { ms, nf } from '../../../shared/constants/scale';
import { colors } from '../../../shared/constants/colors';

interface AgreementTextInterface {
    containerStyle?: any
}

const AgreementText: FC<AgreementTextInterface> = ({
    containerStyle
}) => {

    return (
        <View style={[styles.container, containerStyle]}>
            <Text style={styles.text}>
                By signing up, you agree to our{' '}
                <Text style={styles.link} onPress={() => Linking.openURL("https://www.21genx.com/terms-conditions")}>Terms</Text>.
            </Text>
            <Text style={styles.text}>
                See how we use your data in our{' '}
                <Text style={styles.link} onPress={() => Linking.openURL("https://www.21genx.com/privacy-policy")}>Privacy Policy</Text>.
            </Text>
        </View>
    );
};

export default memo(AgreementText);

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: ms(15),
        paddingVertical: 20,
    },
    text: {
        fontSize: nf(10),
        fontFamily: fonts.italic,
        color: colors.black,
        textAlign: 'center',
        lineHeight: 18
    },
    link: {
        fontFamily: fonts.bold,
        textDecorationLine: 'underline'
    },
});