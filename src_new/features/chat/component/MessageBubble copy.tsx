/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet } from 'react-native'
import React, { FC } from 'react'
import FileBubble from './FileBubble';
import ProductBubble from './ProductBubble';
import CouponBubble from './CouponBubble';
import OfferBubble from './OfferBubble';
import TextBubble from './TextBubble';

interface MessageBubbleInterface {
    data?: any,
    onImagePress?: (url: string) => void
}

const MessageBubble: FC<MessageBubbleInterface> = ({
    data = null,
    onImagePress
}) => {

    const messageType = data?.messageType
    const displayTime = data?.displayTime


    const isMessageOwner = data?.sender === 'user';


    if (!data) { return null }


    if (messageType === 'file') {
        const file = data?.attachmentFile
        return (
            <FileBubble data={file} onImagePress={onImagePress} isMessageOwner={isMessageOwner} displayTime={displayTime} />
        )
    }

    if (messageType === 'product') {

        const product = data?.productDtl
        return (
            <ProductBubble
                product={product}
                displayTime={displayTime}
            />
        )
    }

    if (messageType === 'coupon') {
        const coupon = data?.couponDtl
        return (
            <CouponBubble
                coupon={coupon}
                displayTime={displayTime}
            />
        )
    }
    if (messageType === 'offer') {
        const offer = data?.offerDtl
        // const isExpired = new Date(offer?.validTill).getTime() - new Date().getTime() <= 0
        // console.log('isExpired ', isExpired, offer?.validTill);
        const now = new Date()

        const validTill = new Date(offer?.validTill)
        validTill.setHours(23, 59, 59, 999)

        const isExpired = now.getTime() > validTill.getTime()

        return (
            <OfferBubble
                offer={offer}
                isExpired={isExpired}
                displayTime={displayTime}
            />
        )
    }

    if (messageType === 'text') {
        // console.log(data);

        const messageText = data?.messageText

        return (
            <TextBubble
                messageText={messageText}
                displayTime={displayTime}
                isMessageOwner={isMessageOwner}
            />
        )
    }
}

export default React.memo(MessageBubble, (prev, next) => {
    if (!prev.data || !next.data) { return false; }

    return (
        prev.data._id === next.data._id &&
        prev.data.updatedAt === next.data.updatedAt &&
        prev.data.read === next.data.read
    );
});

const styles = StyleSheet.create({

});
