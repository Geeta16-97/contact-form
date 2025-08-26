const form = document.getElementById('form');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const message = document.getElementById('message');
const check = document.getElementById('check');
const radioGroup = document.getElementsByName('query');

const queryError = document.getElementById('queryError');
const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const emailError = document.getElementById('emailError');
const emailValid = document.getElementById('emailValid');
const messageError = document.getElementById('messageError');
const checkError = document.getElementById('checkError');

const successMessage = document.getElementById('success');

const fileds = [
    { filed: firstName, error: firstNameError },
    { filed: lastName, error: lastNameError },
    { filed: email, error: emailError, valid: emailValid },
    { filed: message, error: messageError },
];

form.addEventListener('submit', function (event) {
    let isValid = true;

    isValid = isQueryValid();

    if (!check.checked) {
        isValid = false;
        checkError.style.display = 'block';
    }

    fileds.forEach(item => {
        if (item.filed.value == '') {
            item.filed.style.border = '1px solid hsl(0, 66%, 54%)';
            item.error.style.display = 'block';
            isValid = false;
        }
        else {
            item.filed.style.border = '1px solid hsl(169, 82%, 27%)';
            item.error.style.display = 'none';
        }
    });

    event.preventDefault();
    if (isValid) {
        form.reset();
        successMessage.style.display = 'block';
    }
});

fileds.forEach(item => {
    item.filed.addEventListener('input', function () {
        if (item.filed.value == '') {
            item.filed.style.border = '1px solid hsl(0, 66%, 54%)';
            item.error.style.display = 'block';
            isValid = false;
        }
        else {
            item.filed.style.border = '1px solid hsl(169, 82%, 27%)';
            item.error.style.display = 'none';
        }
    });
    item.filed.addEventListener('focusout', function () {
        console.log(item.filed);
        if (item.filed.type == 'email' && item.filed.validity.typeMismatch) {
            item.filed.style.border = '1px solid hsl(0, 66%, 54%)';
            item.valid.style.display = 'block';
            isValid = false;
        }
        else if (item.filed.value == '') {
            item.filed.style.border = '1px solid hsl(0, 66%, 54%)';
            item.error.style.display = 'block';
            isValid = false;
        }
        else {
            item.filed.style.border = '1px solid hsl(169, 82%, 27%)';
            item.error.style.display = 'none';
            item.valid.style.display = 'none';
        }
    });
});

radioGroup.forEach(radio => {
    radio.addEventListener('change', (event) => {
        if (event.target.checked) {
            queryError.style.display = 'none';
        }
    });
});

check.addEventListener('change', (event) => {
    if (event.target.checked) {
        checkError.style.display = 'none';
    }
});

function isQueryValid() {
    let isValid = false;

    for (let i = 0; i < radioGroup.length; i++) {
        if (radioGroup[i].checked) {
            isValid = true;
            break;
        }
    }

    if (isValid) {
        return true;
    } else {
        queryError.style.display = 'block';
        return false;
    }
}
