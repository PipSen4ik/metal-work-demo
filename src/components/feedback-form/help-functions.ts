export function formatPhone(value: string, curValue: string) {
    let phoneNumber = undefined
    if (curValue == "") {
        phoneNumber = value.replace(/\D/g, '');
    } else {
        phoneNumber = value.replace(/\D/g, '').slice(1);
    }

    if (Number(phoneNumber) > 10) {
        phoneNumber = phoneNumber.toString().slice(0, 10)
    }

    const numString = phoneNumber.padEnd(10, '_');
    const countryCode = '+7';

    const formattedNumber = countryCode + ' (' + numString.slice(0, 3) + ') ' + numString.slice(3, 6) + '-' + numString.slice(6, 8) + '-' + numString.slice(8);

    return formattedNumber;
}