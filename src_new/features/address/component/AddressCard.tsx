import { View, Text, StyleSheet, StyleProp, ViewStyle, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import CustomButton from '../../../shared/component/CustomButton'
import { icons } from '../../../shared/constants/icons'
import { updateDefaultAddress } from '../addressApi'
import { goBack, navigate } from '../../../app/navigation/NavigationRef'
import { showToast } from '../../../../src/utils/toast'

interface AddressCardInterface {
    screen?: string
    data?: Record<string, any>
    containerStyle?: StyleProp<ViewStyle>
    showActionButton?: boolean
    showEditButton?: boolean
    canGoBack?: boolean
    onUpdateDefaultAddress?: () => void
    onDelete?: (address_id: string) => void
}

const AddressCard: FC<AddressCardInterface> = ({
    screen = '',
    data,
    containerStyle,
    showActionButton = false,
    showEditButton = true,
    canGoBack = true,
    onUpdateDefaultAddress,
    onDelete
}) => {

    const [loading, setLoading] = useState(false)


    const onDeliverHere = async () => {
        setLoading(true)
        const res = await updateDefaultAddress(data?._id)
        setLoading(false)
        if (res?.success) {
            onUpdateDefaultAddress?.()
            if (canGoBack) {
                goBack()
            }
        } else {
            showToast('error', res?.message)
        }
    }

    const labelBgColor = data?.addressType === 'Office' ? colors.grey1 : data?.addressType === 'Others' ? colors.green2 : colors.yellow4
    const labelColor = (data?.addressType === 'Office' || data?.addressType === 'Others') ? colors.white : colors.black
    return (
        <View style={[styles.container, containerStyle]}>
            <View style={[styles.row, { justifyContent: 'space-between' }]}>
                <View style={styles.row}>
                    <Text style={styles.label}>{data?.name}</Text>
                    <View style={[styles.addressLabelContainer, { backgroundColor: labelBgColor }]}>
                        <Text style={[styles.addressLabel, { color: labelColor }]}>{data?.addressType}</Text>
                    </View>
                </View>
                {
                    data?.isDefault &&
                    <View style={[[styles.addressLabelContainer, { backgroundColor: colors.blue5, borderRadius: 100 }]]}>
                        <Text style={styles.addressLabel}>Default</Text>
                    </View>
                }
            </View>
            <Text style={[styles.label2, styles.mt_8]}>{data?.house_address}, {data?.area_address}, {data?.landmark}, {data?.city}</Text>
            <Text style={styles.label2}>{data?.state}: {data?.pincode}</Text>
            <Text style={styles.label2}>{data?.mobile}</Text>

            {
                showActionButton &&
                <View style={[styles.row, styles.mt_10, { gap: 15 }]}>
                    {
                        showEditButton &&
                        <TouchableOpacity style={styles.editButton}
                            onPress={() => navigate('editaddress', { addressData: data })}
                        >
                            <Image source={icons.pencilfill} resizeMode='contain' style={styles.icon2} />
                        </TouchableOpacity>
                    }
                    {
                        showEditButton &&
                        <TouchableOpacity onPress={() => onDelete?.(data?._id)}>
                            <Image source={icons.trash} resizeMode='contain' style={styles.icon} />
                        </TouchableOpacity>
                    }
                    {
                        !data?.isDefault &&
                        <CustomButton
                            label={(screen && screen === "profile") ? 'Make Default' : 'Deliver Here'}
                            labelStyle={styles.buttonLabel}
                            containerStyle={styles.button}
                            onPress={onDeliverHere}
                            loading={loading}
                        />
                    }
                </View>
            }

        </View>
    )
}

export default memo(AddressCard)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        padding: ms(15),
        borderRadius: 8
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    flex1: {
        flex: 1
    },
    mt_8: {
        marginTop: ms(8)
    },
    mt_10: {
        marginTop: ms(10)
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black
    },
    label2: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black,
        lineHeight: nf(18)
    },
    addressLabelContainer: {
        backgroundColor: colors.yellow4,
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 5,
        marginLeft: 8
    },
    addressLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(9),
        color: colors.black,
    },
    button: {
        width: '40%',
        height: 30,
        borderRadius: 30
    },
    buttonLabel: {
        fontSize: nf(10)
    },
    icon: {
        width: 30,
        height: 30
    },
    icon2: {
        width: 27,
        height: 27
    },
    radioIcon: {
        width: 16,
        height: 16,
        marginRight: 5
    },
    editButton: {
        // position: 'absolute',
        // bottom: 0,
        // right: 0
    }
})