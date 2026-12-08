export const validateCard = ({
    name,
    number,
    expire,
    cvv,
}: {
    name: string;
    number: string;
    expire: string;
    cvv: string;
}) => {
    if (!name?.trim()) {
        return 'Card holder name is required';
    }

    // Remove spaces from card number
    const cardNumber = number.replace(/\s/g, '');

    if (!/^\d{13,19}$/.test(cardNumber)) {
        return 'Enter a valid card number';
    }

    if (!/^\d{2}\/\d{2}$/.test(expire)) {
        return 'Expiry must be in MM/YY format';
    }

    const [month, year] = expire.split('/');

    if (+month < 1 || +month > 12) {
        return 'Invalid expiry month';
    }

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;

    if (
        +year < currentYear ||
        (+year === currentYear && +month < currentMonth)
    ) {
        return 'Card has expired';
    }

    if (!/^\d{3,4}$/.test(cvv)) {
        return 'Enter a valid CVV';
    }

    return null;
};