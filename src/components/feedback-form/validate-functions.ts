export function validateName(value: string) {
    let error;
    if (!value) {
        error = 'Обязательное поле - Имя';
    } else if (
        !/^[A-Za-zА-Яа-я]+(?:[ '-][A-Za-zА-Яа-я]+)*$/i.test(value)) {
        error = 'Неверный формат имени';
    }
    return error;
}

export function validatePhone(value: string) {
    let error;
    if (!value) {
        error = 'Обязательное поле - Телефон';
    } else if (
        !/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/i.test(value)) {
        error = 'Неверный формат телефона';
    }
    return error;
}

export function validateChecbox(value: boolean) {
    let error;
    if (!value) {
        error = 'Обязательное поле - Согласие';
    }
    return error;
}