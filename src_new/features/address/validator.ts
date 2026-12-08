// import { showToast } from "../../shared/utils/toastConfig";
export const validateData = (
    name: string,
    phoneNo: string,
    pincode: string,
    address1: string,
    address2: string,
    landmark: string,
    city: string,
    selectedState: string,
    addressType: any,
) => {

    const errors = {
        name: '',
        phoneNo: '',
        pincode: '',
        address1: '',
        address2: '',
        landmark: '',
        city: '',
        state: '',
        addressType: '',
    };

    if (!name.trim()) {
        errors.name = 'Please enter your full name.';
    }

    if (!phoneNo.trim()) {
        errors.phoneNo = 'Please enter your mobile number.';
    } else if (!/^\d{10}$/.test(phoneNo)) {
        errors.phoneNo = 'Please enter a valid mobile number.';
    }

    if (!pincode.trim()) {
        errors.pincode = 'Please enter your pincode.';
    } else if (!/^\d{6}$/.test(pincode)) {
        errors.pincode = 'Please enter a valid pincode.';
    }

    if (!address1.trim()) {
        errors.address1 = 'Please enter your house address.';
    }

    if (!address2.trim()) {
        errors.address2 = 'Please enter your area address.';
    }

    if (!landmark.trim()) {
        errors.landmark = 'Please enter a landmark.';
    }

    if (!city.trim()) {
        errors.city = 'Please enter your city.';
    }

    if (!selectedState || selectedState === 'Select State') {
        errors.state = 'Please select a state.';
    }

    if (!addressType) {
        errors.addressType = 'Please select an address type.';
    }

    return {
        isValid: Object.values(errors).every(error => error === ''),
        errors,
    };
};