document.addEventListener("DOMContentLoaded", () => {
    const logoIcon = document.getElementById("auth-logo-icon");
    if (logoIcon) logoIcon.innerHTML = icon("mountain");

    bindLoginForm();
    bindRegisterForm();
});

function bindLoginForm() {
    const logForm = document.querySelector('#login-form');
    logForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const data = new FormData(logForm);

        const email = data.get("email");
        const password = data.get("password");

        if (!email || !password) {
            console.error("email or password is null");
        }
        
        const dataFromLogForm = {
            email: email,
            password: password
        }

        console.log(dataFromLogForm)

        fetch("/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                [getCsrfHeaderName()]: getCsrfToken(),
            },
            body: JSON.stringify(dataFromLogForm),
        })
        .then ((responce) => {
            if (!responce.ok) {
                throw new Error(`http request fail ${responce.status}`);
            }
        })
        .then ((result) => {
            console.log("log in is done")
        })
        .catch ((error) => {
            console.log(error)
        }) 
    })
}

function bindRegisterForm() {
    const regForm = document.querySelector("#register-form");

    regForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const dataFromReg = new FormData(regForm);

        const name = dataFromReg.get("name");
        const email = dataFromReg.get("email");
        const pswd = dataFromReg.get("pswd");

        if (!name || !email || !pswd) {
            console.error("name or email or password is null");
            return;
        }

        if (
            name.length < 2 ||
            pswd.length < 6 ||
            !(pswd[0] === pswd[0].toUpperCase()) ||
            !hasSpecialChar(pswd)
        ) {
            console.error("Данные не проходят условие.");
            return;
        }

        const user = {
            name: name,
            email: email,
            password: pswd,
        };

        fetch("/auth/reg", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                [getCsrfHeaderName()]: getCsrfToken(),
            },
            body: JSON.stringify(user),
        })
            .then((responce) => {
                if (!responce.ok) {
                    httpStatusHandler(responce.status)
                    throw new Error(`http request fail ${responce.status}`);
                }
                console.log("responce is ok");
                return responce.json();
            })
            .then((result) => {
                console.log("done");
                document.getElementById("regFormCont").style.display = "none";
                verification(user.email);
            })
            .catch((error) => {
                console.error(error);
            });
        
    });
}
//======================================
//Verification
//======================================
const verification = (email) => {
    const verificationForm = document.getElementById("verification_form");
    const container = document.querySelector(".enter_code");
    const inputs = container.querySelectorAll("input");
    const formData = document.querySelector("#verification_form");
//========================================================================================================
    verificationForm.style.display = "flex";
    inputs.forEach((input, index) => {
        input.addEventListener("input", (e) => {
            input.value = input.value.replace(/[^0-9]/g, "");
            if (input.value && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        });

        input.addEventListener("keydown", (e) => {
            if (e.key === "Backspace") {
                if (!input.value && index > 0) {
                    inputs[index - 1].value = "";
                    inputs[index - 1].focus();
                } else {
                    input.value = "";
                }
                e.preventDefault();
            }
        });

        input.addEventListener("paste", (e) => {
            e.preventDefault();
            const pastedData = e.clipboardData
                .getData("text")
                .replace(/[^0-9]/g, "");

            if (pastedData.length > 0) {
                let dataIndex = 0;
                for (
                    let i = index;
                    i < inputs.length && dataIndex < pastedData.length;
                    i++
                ) {
                    inputs[i].value = pastedData[dataIndex];
                    dataIndex++;
                }
                const nextFocusIndex = Math.min(
                    index + pastedData.length,
                    inputs.length - 1,
                );
                inputs[nextFocusIndex].focus();
            }
        });
    });
    //========================================================================================================
    formData.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(formData);

        let code = "";

        for (let idCodeNumbers = 1; idCodeNumbers <= 6; idCodeNumbers++) {
            const baseCodeName = "code";
            code += data.get(baseCodeName + idCodeNumbers);
        }

        const verification = {
            email: email,
            code: code
        }

        fetch("/auth/reg/verification", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                [getCsrfHeaderName()]: getCsrfToken(),
            },
            body: JSON.stringify(verification),
        })
            .then((responce) => {
                if (!responce.ok) {
                    throw new Error(`HTTP request is fail ${responce.status}`);
                }
            })
            .then((result) => {
                console.log("done");
                console.log(result);
                window.location.replace("http://127.0.0.1:8080/");
            })
            .catch((error) => {
                throw new Error(`ERROR:${error}`);
            });
    });
};
//============================================================================================
//============================================================================================
//============================================================================================
const httpStatusHandler = (code) => {

    const textForErrors = document.getElementById("text_Error");

    const defaultTextAndColor = () => {
        textForErrors.textContent = "Присоединяйтесь к комьюнити райдеров";
        textForErrors.style.color = "#a3acb9";
    }

    const writeErrorMessage = (message) => {
        textForErrors.textContent = message;
        textForErrors.style.color = "rgb(217, 51, 51)";
    }

    switch (code) {
        case 429:
            writeErrorMessage("Пожалуйста повторите попытку через 15 минут")
            setTimeout(defaultTextAndColor, 30000);
            break;
        case 409:
            writeErrorMessage("Такой пользователь уже существует");
            setTimeout(defaultTextAndColor, 30000);
            break;
    }
}
//============================================================================================
//============================================================================================
//============================================================================================
const hasSpecialChar = (word) => {
    const specialSymbols = ["!", "#", "@", "$", "%", "&"];
    return word.split("").some((char) => specialSymbols.includes(char));
};

function getCsrfToken() {
    return document.querySelector('meta[name="_csrf"]').content;
}
function getCsrfHeaderName() {
    return document.querySelector('meta[name="_csrf_header"]').content;
}


//==================================================================
//VISUAL
//==================================================================
const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");

const moreThanSixSymbols = document.getElementById("moreThanSix");
const upperCase = document.getElementById("upperCase");
const oneSpecialSymbols = document.getElementById("oneSpecialSymbols");
const nameMoreThanTwoSymbols = document.getElementById("nameMoreThanTwoSymbols");

passwordInput.addEventListener('input', (event) => {
    const valueInput = event.target.value;
    if (valueInput.length > 6) {
        moreThanSixSymbols.style.color = "rgb(58, 196, 41)";
    } else {
        moreThanSixSymbols.style.color = "rgb(217, 51, 51)";
    }
    
    if (/^[A-ZА-ЯЁ]/.test(valueInput)) {
        upperCase.style.color = "rgb(58, 196, 41)";
    } else {
        upperCase.style.color = "rgb(217, 51, 51)";
    }

    if (hasSpecialChar(valueInput)) {
        oneSpecialSymbols.style.color = "rgb(58, 196, 41)";
    } else {
        oneSpecialSymbols.style.color = "rgb(217, 51, 51)";
    }
});

nameInput.addEventListener ('input', (event) => {
    const valueInput = event.target.value;
    if (valueInput.length >= 2) {
        nameMoreThanTwoSymbols.style.color = "rgb(58, 196, 41)";
    } else {
        nameMoreThanTwoSymbols.style.color = "rgb(217, 51, 51)";
    }
});
//==================================================================
//==================================================================
//==================================================================