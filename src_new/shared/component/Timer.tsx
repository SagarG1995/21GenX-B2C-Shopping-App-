import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { FC, useEffect, useState, useRef, memo } from 'react'
import { fonts } from '../../../src/utils/variables'
import { colors } from '../constants/colors'

interface TimerInterface {
    onPressResend?: () => void
}

const Timer: FC<TimerInterface> = ({
    onPressResend
}) => {
    const [time, setTime] = useState(60)
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        startTimer();
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        }
    }, []);

    useEffect(() => {
        if (time <= 0) {
            closeTimer();
        } else {
            startTimer();
        }
    }, [time]);

    const startTimer = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current); // Clear any previous timers
        }

        timerRef.current = setTimeout(() => {
            setTime(prev => prev - 1);
        }, 1000);
    }

    const closeTimer = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
    }

    const onResend = () => {
        if (onPressResend) {
            setTime(60); // Reset the timer when Resend is pressed
            onPressResend();
        }
    }

    return (
        <View style={[styles.container]}>
            {time === 0 ? (
                <TouchableOpacity style={styles.btn} onPress={onResend}>
                    <Text style={[styles.text]}>Didn’t Receive Code? <Text style={{ color: colors.black, fontFamily: fonts.bold }}>Resend OTP</Text></Text>
                </TouchableOpacity>
            ) : (
                <View style={{ flexDirection: 'row' }}>
                    <Text style={styles.text}>Resend OTP in: </Text>
                    <Text style={styles.text}>00:{time} Seconds</Text>
                </View>
            )}
        </View>
    )
}

export default memo(Timer)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 5,
        alignItems: 'center',
        marginTop: 15
    },
    text: {
        fontFamily: fonts.regular,
        fontSize: 13,
        color: colors.grey26
    },
    btn: {
        // paddingVertical: 10
    }
})
