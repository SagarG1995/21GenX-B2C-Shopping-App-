import { BackHandler, StyleSheet } from 'react-native'
import React, { FC, useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { fonts } from '../../../shared/constants/fonts';
import { ms, nf } from '../../../shared/constants/scale';
import { colors } from '../../../shared/constants/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FeedbackStepCounter from './FeedbackStepCounter';
import ReviewStep1 from './ReviewStep1';
import ReviewStep2 from './ReviewStep2';
import ReviewStep3 from './ReviewStep3';
import { NEGATIVE_TAGS, POSITIVE_TAGS, StepPayload } from '../variables';
import { useAppSelector } from '../../../redux/store';
import { addFeedback, updateFeedback } from '../orderApi';
import { showToast } from '../../../../src/utils/toast';
import FullScreenLoader from '../../../shared/component/FullScreenLoader';


/* ---------------- Upload helpers (outside component, no re-creation on render) ---------------- */

const MAX_IMAGES = 4;

const EXT_BY_MIME: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'video/mp4': 'mp4',
    'video/quicktime': 'mov',
    'video/webm': 'webm',
};

const MIME_BY_EXT: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    mp4: 'video/mp4',
    mov: 'video/quicktime',
    webm: 'video/webm',
};

// Keep file:// and content:// URIs as-is; prefix raw paths only
const toUploadUri = (path: string) => {
    if (!path) return '';
    // keep content:// as-is for Android
    if (path.startsWith('content://')) return path;
    if (path.startsWith('file://')) return path;
    // iOS: path is /var/mobile/... - MUST add file://
    return `file://${path}`;
};

/*
 Resolve MIME from the actual file on disk first (crop-picker often converts
 HEIC/PNG to .jpg in its tmp folder while still reporting the original mime),
 then fall back to the picker's mime, normalised to what the backend accepts.
*/
const resolveMime = (path: string, pickerMime: string | undefined, fallback: string) => {
    const ext = path.split('?')[0].split('.').pop()?.toLowerCase() || '';
    if (MIME_BY_EXT[ext]) return MIME_BY_EXT[ext];

    const m = (pickerMime || fallback).toLowerCase();
    if (m === 'image/jpg' || m === 'image/heic' || m === 'image/heif') return 'image/jpeg';
    return m;
};


interface OrderReviewBottomSheet {
    product?: any
    onClose?: () => void
    onSuccess?: () => void
}

const OrderReviewBottomSheet: FC<OrderReviewBottomSheet> = ({
    product,
    onClose,
    onSuccess
}) => {

    const insets = useSafeAreaInsets()
    const sheetRef = useRef<BottomSheetModal>(null);
    const { feedbackMedia } = useAppSelector(s => s?.order)

    const [step, setStep] = useState(1)
    const [rating, setRating] = useState(0)
    const [tags, setTags] = useState<string[]>([])
    const [loading, setLoading] = useState(false)

    const closeSheet = useCallback(() => {
        sheetRef.current?.dismiss();
        onClose?.()
        return true;
    }, [onClose]);

    useEffect(() => {
        sheetRef.current?.present();
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            closeSheet
        );
        return () => {
            backHandler.remove();
        };
    }, [closeSheet]);


    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            onPress={closeSheet}
        />
    )

    const onNextStep = useCallback(({ type, value }: StepPayload) => {
        if (type === 'rating') {
            setRating(value)
        }
        if (type === 'tags') {
            setTags(value)
        }
        setStep(s => (s < 3 ? s + 1 : s))
    }, [])


    const onSubmit = useCallback(async (experience: string) => {
        if (loading) return; // prevent double submit

        if (!product?.order_id || !product?.product_id) {
            showToast('error', 'Product information missing. Please try again.');
            return;
        }

        if (!rating || rating < 1 || rating > 5) {
            showToast('error', 'Please select a rating.');
            return;
        }

        const reviewText = experience?.trim();
        if (!reviewText) {
            showToast('error', 'Please write your review.');
            return;
        }

        const images = feedbackMedia?.images || [];
        const video = feedbackMedia?.video?.path ? feedbackMedia.video : null;

        if (images.length > MAX_IMAGES) {
            showToast('error', `You can upload a maximum of ${MAX_IMAGES} images.`);
            return;
        }

        const isNegativeRating = rating <= 3;
        const formData = new FormData();

        // Normal fields
        formData.append('order_id', String(product.order_id));
        formData.append('product_id', String(product.product_id));
        formData.append('rating', String(rating));
        formData.append('review', reviewText);

        // Tags - arrays must be JSON.stringify-ed in FormData
        if (isNegativeRating) {
            formData.append('experience_tags', '[]');
            formData.append('issue_tags', JSON.stringify(tags || []));
        } else {
            formData.append('issue_tags', '[]');
            formData.append('experience_tags', JSON.stringify(tags || []));
        }

        // Images - React Native FormData reads ONLY { uri, name, type }
        images.forEach((file: any, index: number) => {
            const mime = resolveMime(file.path, file.mime, 'image/jpeg');

            formData.append('media', {
                uri: toUploadUri(file.path),
                // uri: file.path,
                name: `photo_${Date.now()}_${index}.${EXT_BY_MIME[mime] || 'jpg'}`,
                type: mime, // ✅ must be `type`, NOT `mimetype`
            } as any);
        });

        // Video
        if (video) {
            const mime = resolveMime(video.path, video.mime, 'video/mp4');

            formData.append('media', {
                uri: toUploadUri(video.path),
                // uri: video.path,
                name: `video_${Date.now()}.${EXT_BY_MIME[mime] || 'mp4'}`,
                type: mime, // ✅
            } as any);
        }

        if (__DEV__) {
            console.log('FormData parts:', (formData as any)._parts);
        }

        try {
            setLoading(true)
            const response = product?.has_review ? await updateFeedback(product?.review?._id, formData) : await addFeedback(formData)
            console.log(response);

            if (response?.success) {
                showToast('success', 'Review Submitted Successfully.')
                onSuccess?.()
                closeSheet()
            } else {
                showToast('error', response?.message || 'Failed to submit review.')
            }
        } catch (error: any) {
            console.log(error);

            const message =
                error?.response?.data?.message || error?.message || 'Something went wrong.';
            showToast('error', message)
        } finally {
            setLoading(false)
        }

    }, [loading, rating, tags, onSuccess, feedbackMedia, product, closeSheet])


    return (
        <BottomSheetModal
            ref={sheetRef}
            enableDynamicSizing
            index={0}
            enablePanDownToClose
            backdropComponent={renderBackdrop}
            onDismiss={closeSheet}
            handleIndicatorStyle={styles.indicator}
            enableBlurKeyboardOnGesture
            keyboardBehavior='interactive'
            keyboardBlurBehavior="restore"
            topInset={insets.top}
            style={styles.sheet}
        >
            <BottomSheetScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <FeedbackStepCounter step={step} />
                {step === 1 && <ReviewStep1 product={product} onNext={onNextStep} />}
                {step === 2 && (
                    <ReviewStep2
                        tags={(rating >= 1 && rating <= 3) ? NEGATIVE_TAGS : POSITIVE_TAGS}
                        selectedTags={(rating >= 1 && rating <= 3) ? product?.review?.issue_tags : product?.review?.experience_tags}
                        onNext={onNextStep}
                        onSkip={() => setStep(s => s + 1)}
                    />
                )}
                {step === 3 && <ReviewStep3 product={product} maybeLater={closeSheet} submit={onSubmit} />}
            </BottomSheetScrollView>
            {
                loading &&
                <FullScreenLoader />
            }
        </BottomSheetModal>
    )
}

export default OrderReviewBottomSheet


const styles = StyleSheet.create({
    sheet: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
    },
    indicator: {
        backgroundColor: colors.grey1,
        width: ms(90),
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    content: {
        paddingTop: 10,
        paddingBottom: 30,
        paddingHorizontal: ms(15),
    },
    scroll: {
        paddingBottom: 20,
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black
    },
})