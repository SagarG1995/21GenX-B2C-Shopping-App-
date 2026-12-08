import { } from 'react-native'
import React, { FC } from 'react'
import Modal from 'react-native-modal';
import { ImageModalContentBase } from './ImageModalContent';


interface ImageZoomModalInterface {
    data?: any[],
    onClose?: () => void,
    isVisible?: boolean
}

const ImageZoomModal: FC<ImageZoomModalInterface> = ({
    data = [],
    onClose,
    // isVisible = false
}) => {

    // const [activeIndex, setActiveIndex] = useState(0)
    // const [visible, setVisible] = useState(false)

    // useEffect(() => {
    //     setVisible(isVisible)
    //     if (isVisible) {
    //         setActiveIndex(0);
    //     }
    // }, [isVisible])

    return (
        <Modal
            isVisible
            backdropTransitionOutTiming={0}
            style={{
                margin: 0,
            }}
            animationIn={'fadeIn'}
            animationOut={'fadeOut'}
            hasBackdrop={false}
            onBackButtonPress={onClose}
        >
            <ImageModalContentBase
                data={data}
                onClose={onClose}
            />
        </Modal>
    )
}

export default React.memo(ImageZoomModal);