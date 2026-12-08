import {
    View,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import React, { FC, memo, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '../../../redux/store';
import CacheImage from '../../../shared/component/CacheImage';
import { useImageAspectRatio } from '../../../shared/hooks/useImageAspectRatio';
import { getShopMenu } from '../shopApi';
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions';

interface ShopMenuSectionInterface {

}

const ShopMenu: FC<ShopMenuSectionInterface> = ({ }) => {

    const { menu } = useAppSelector(s => s.shop)
    const navigation = useNavigation<any>();
    const aspectRatio = useImageAspectRatio(menu?.[0]?.image) || 1

    const onPageRedirection = (page: any) => {
        if (page === 'Category') {
            navigation.navigate('category');
        }
        else if (page === 'Brand') {
            navigation.navigate('allbrands');
        }
        else if (page === 'Awards') {
            navigation.navigate('allawards');
        }
        else if (page === 'Country') {
            navigation.navigate('allcountry');
        }
        else if (page === 'Utility') {
            navigation.navigate('utility');
        }
    };

    useEffect(() => {
        const init = async () => {
            await getShopMenu();
        };
        init()
    }, [])

    if (menu?.length === 0) return null
    return (
        <View style={styles.container}>
            {menu?.map((item: any, index: number) => (
                <TouchableOpacity
                    onPress={() => onPageRedirection(item?.title)}
                    style={{
                        width: SCREEN_WIDTH - 30,
                        marginTop: index !== 0 ? 10 : 0,
                    }}
                    key={item._id}
                    activeOpacity={0.7}>
                    <CacheImage
                        uri={item?.image}
                        style={[styles.bacImgStyle, { aspectRatio: aspectRatio }]}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            ))}
        </View>
    );
};
export default memo(ShopMenu);
const styles = StyleSheet.create({
    container: {
        marginHorizontal: 15,
        // backgroundColor: 'red'
    },
    bacImgStyle: {
        width: '100%',
        borderRadius: 10,
        overflow: 'hidden',
    },
});