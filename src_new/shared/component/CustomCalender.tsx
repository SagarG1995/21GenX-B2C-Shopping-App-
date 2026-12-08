/* eslint-disable @typescript-eslint/no-unused-vars */

import { View, Text, StyleSheet, TouchableOpacity, Modal, Image } from 'react-native'
import React, { FC, memo, useEffect, useState } from 'react'
import RNDateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import moment from 'moment'
import CustomButton from './CustomButton'
import { icons } from '../constants/icons'
import { colors } from '../constants/colors'
import { fonts } from '../constants/fonts'
import { isIOS } from '../constants/dimensions'

interface CustomCalenderInterface {
    containerStyle?: any,
    label?: string,
    placeholder?: string,
    value?: string,
    onChangeDate?: (date: any) => void
}

const CustomCalender: FC<CustomCalenderInterface> = ({
    containerStyle,
    label,
    placeholder,
    value,
    onChangeDate
}) => {

    const [openModal, setOpenModal] = useState(false)
    const [_date, setDate] = useState<Date | null>(null)


    useEffect(() => {
        if (value !== '') {
            const parsedDate = moment(value).isValid() ? moment(value).toDate() : null;
            setDate(parsedDate);
        }
    }, [setDate, value]);

    const onSetDate = (event: DateTimePickerEvent, date?: Date) => {
        const { type } = event;
        if (type === 'dismissed') {
            setOpenModal(false);
            return;
        }
        if (!date) {
            return;
        }
        const d =
            date.getDate() +
            '-' +
            (date.getMonth() + 1) +
            '-' +
            date.getFullYear();

        const [day, month, year] = d.split('-').map(Number);

        const dateUTC = new Date(Date.UTC(year, month - 1, day));
        const isoString = dateUTC.toISOString();

        setDate(date);

        // if (!isIOS) {
        onChangeDate?.(isoString);
        setOpenModal(false);
        // }
    };

    return (
        <View style={[styles.container, containerStyle]}>
            {
                label &&
                <Text style={styles.label}>{label}</Text>
            }
            <TouchableOpacity style={styles.field} onPress={() => setOpenModal(true)}>
                {
                    openModal ?
                        <RNDateTimePicker
                            value={_date || new Date()}
                            mode="date"
                            display="default"
                            maximumDate={new Date()}
                            onChange={onSetDate}
                        />
                        :
                        <Text style={styles.value}>
                            {
                                _date
                                    ? moment(_date).format('DD-MM-YYYY')
                                    : value
                                        ? moment(value).format('DD-MM-YYYY')
                                        : placeholder
                            }
                        </Text>
                }

                <Image
                    source={icons.calender}
                    style={styles.icon}
                    resizeMode='contain'
                />
            </TouchableOpacity>

        </View>
    )
}

export default memo(CustomCalender)

const styles = StyleSheet.create({
    container: {
        // flexDirection: 'row',
        // alignItems: 'center'
    },
    icon: {
        width: 20,
        height: 20,
    },
    field: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 40,
        borderColor: colors.grey22,
        borderWidth: 1,
        borderRadius: 8,
        marginTop: 8,
        paddingHorizontal: 10
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: 14,
        color: colors.black
    },
    value: {
        flex: 1,
        fontFamily: fonts.regular,
        fontSize: 14,
        color: colors.black,
    },
    modal: {
        flex: 1,
        backgroundColor: colors.transparentBlack,
        justifyContent: 'center',
    },
    modalcontent: {
        marginHorizontal: 15,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: colors.white,
        padding: 10,
        // paddingBottom: 20
    }
})