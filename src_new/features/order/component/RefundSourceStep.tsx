
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { icons } from '../../../shared/constants/icons';
import { fonts } from '../../../shared/constants/fonts';
import { colors } from '../../../shared/constants/colors';
import BottomSheetTextBox from '../../../shared/component/BottomSheetTextBox';
import { nf } from '../../../shared/constants/scale';

type RefundType = 'bank' | 'upi' | 'wallet' | null;

interface RefundSourceStep {
    onChooseOption?: (option: any) => void
}

const RefundSourceStep: FC<RefundSourceStep> = ({
    onChooseOption
}) => {

    const [selected, setSelected] = useState<RefundType>(null);

    const [bankDetails, setBankDetails] = useState({
        beneficiaryName: '',
        accountNumber: '',
        reConfirmAccountNumber: '',
        ifscCode: '',
        beneficiaryAccountType: 'savings',
    });

    const [upi, setUpi] = useState('');


    const handleSelect = (value: RefundType) => {
        setSelected(value);

        if (value === 'wallet') {
            onChooseOption?.({
                type: 'wallet',
            });
        }

        if (value === 'upi') {
            onChooseOption?.({
                type: 'upi',
                upi,
            });
        }

        if (value === 'bank') {
            onChooseOption?.({
                type: 'bank',
                bankDetails,
            });
        }
    };

    // 🔥 Handle UPI
    const handleUpiChange = (text: string) => {
        setUpi(text);

        if (selected === 'upi') {
            onChooseOption?.({
                type: 'upi',
                upi: text
            });
        }
    };

    const handleBankChange = (key: string, value: string) => {
        setBankDetails(prev => {
            const updated = { ...prev, [key]: value };
            if (selected === 'bank') {
                onChooseOption?.({
                    type: 'bank',
                    bankDetails: updated
                });
            }
            return updated;
        });
    };


    const renderRadio = (label: string, value: RefundType) => (
        <TouchableOpacity
            style={styles.option}
            onPress={() => handleSelect(value)}
        >
            <Image source={selected === value ? icons.radioactive : icons.radioinactive} style={styles.radioIcon} resizeMode="contain" />
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
    );

    const renderAccountType = (label: string, value: string) => (
        <TouchableOpacity
            style={styles.typeOption}
            onPress={() => handleBankChange('beneficiaryAccountType', value)}
        >
            <Image
                source={
                    bankDetails.beneficiaryAccountType === value
                        ? icons.radioactive
                        : icons.radioinactive
                }
                style={styles.radioIcon}
            />
            <Text style={styles.text}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Process the Refundable amount to</Text>
            {renderRadio('Bank Account', 'bank')}
            {selected === 'bank' && (
                <View style={styles.form}>
                    <BottomSheetTextBox
                        value={bankDetails.beneficiaryName}
                        placeholder="Account Holder Name"
                        onChangeText={(text) => handleBankChange('beneficiaryName', text)}

                    />
                    <BottomSheetTextBox
                        value={bankDetails.accountNumber}
                        placeholder="Account Number"
                        keyboardType="numeric"
                        maxLength={16}
                        onChangeText={(text) => handleBankChange('accountNumber', text)}
                        containerStyle={{ marginTop: 10 }}
                    />
                    <BottomSheetTextBox
                        value={bankDetails.reConfirmAccountNumber}
                        placeholder="Re Enter Account Number"
                        keyboardType="numeric"
                        maxLength={16}
                        onChangeText={(text) => handleBankChange('reConfirmAccountNumber', text)}
                        containerStyle={{ marginTop: 10 }}
                    />
                    <BottomSheetTextBox
                        value={bankDetails.ifscCode}
                        placeholder="IFSC Code"
                        onChangeText={(text) => handleBankChange('ifscCode', text)}
                        containerStyle={{ marginTop: 10 }}
                    />
                    <View style={styles.typeContainer}>
                        <Text style={styles.typeLabel}>Account Type</Text>

                        <View style={styles.typeRow}>
                            {renderAccountType('Savings', 'savings')}
                            {renderAccountType('Current', 'current')}
                        </View>
                    </View>
                </View>
            )}
            {renderRadio('UPI', 'upi')}
            {selected === 'upi' && (
                <View style={styles.form}>
                    <BottomSheetTextBox
                        value={upi}
                        placeholder={'Enter your UPI Id'}
                        onChangeText={handleUpiChange}
                        keyboardType={'email-address'}
                    />
                </View>
            )}
            {renderRadio('Wallet', 'wallet')}
        </View>
    )
}

export default memo(RefundSourceStep)


const styles = StyleSheet.create({
    container: {
        marginTop: 25
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.grey2,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10
    },
    radioIcon: {
        width: 20,
        height: 20
    },
    label: {
        fontFamily: fonts.semiBold,
        fontSize: 14,
        color: colors.black,
        marginLeft: 5
    },
    text: {
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.black,
        marginLeft: 5
    },
    form: {
        marginVertical: 15
    },
    typeContainer: {
        marginTop: 15,
    },

    typeLabel: {
        fontFamily: fonts.medium,
        fontSize: 13,
        color: colors.grey7,
        marginBottom: 8
    },

    typeRow: {
        flexDirection: 'row',
    },

    typeOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 20
    },

})