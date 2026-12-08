import React, { memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { colors } from '../../../shared/constants/colors';
import { ms, nf } from '../../../shared/constants/scale';
import { fonts } from '../../../shared/constants/fonts';

const TabButton = ({ state, navigation }: any) => {
    return (
        <View style={styles.container}>
            {state.routes.map((route: { key: React.Key | null | undefined; name: string; }, index: any) => {
                const isFocused = state.index === index;

                return (
                    <TouchableOpacity
                        key={route.key}
                        style={[
                            styles.button,
                            isFocused && styles.activeButton,
                        ]}
                        onPress={() => navigation.navigate(route.name)}
                    >
                        <Text
                            style={[
                                styles.buttonLabel,
                                isFocused && styles.activeButtonLabel,
                            ]}
                        >
                            {route.name === 'Home' ? 'Home' : 'Product'}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default memo(TabButton);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.grey14,
        alignSelf: 'center',
        marginVertical: ms(15),
        borderRadius: 100,
        overflow: 'hidden',
    },
    button: {
        height: ms(30),
        justifyContent: 'center',
        paddingHorizontal: ms(20),
    },
    activeButton: {
        backgroundColor: colors.black,
        borderRadius: 100,
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.black,
    },
    activeButtonLabel: {
        color: colors.white,
    },
});