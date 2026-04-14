const arrHobbies = [];
const arrComuna = [["Futrono",5180000], ["Lago Ranco",5220000], ["La Unión",5250000], ["Río Bueno",5240000], ["Corral",5190000], ["Lanco",5160000], ["Los Lagos",5170000], ["Máfil",5200000], ["Mariquina",5150000], ["Paillaco",5230000], ["Panguipulli",5210000], ["Valdivia",5090000]];
function agregar() {
    const hobby = document.getElementById("hobby").value;
    arrHobbies.push(hobby);
    listarHobbies();
}

function listarHobbies() {
    const ul = document.getElementById("lista-hobbies");
    ul.innerHTML = "";
    for (let index = 0; index < arrHobbies.length; index++) {
        const element = arrHobbies[index];
        const li = document.createElement("li");
        li.innerText = element;
        li.className = "list-group-item";
        ul.appendChild(li);
    }
}

function validar() {
    // retorna true en caso de que el formulario completo sea valido
    // y false en caso contrario
    const returnUsername = validarUsername();
    const returnEmail = validarEmail();
    const returnPassword = validarPassword();
    const returnNumero = validarNumero();
    const returnComuna = validarComuna();
    return returnUsername && returnEmail && returnPassword && returnNumero && returnComuna;
}

function nightToggle() {
    // activa o desactiva el modo nocturno
    const body = document.body;
    const currentTheme = body.getAttribute("data-bs-theme");
    if (currentTheme === "dark") {
        body.setAttribute("data-bs-theme", "light");
    } else {
        body.setAttribute("data-bs-theme", "dark");
    }
}
;


function validarEmail() {
    const email = document.getElementById("email").value;
    const divEmailMsg = document.getElementById("email-msg");
    if (email == "") {
        divEmailMsg.innerText = "El correo electronico no puede estar vacío";
        divEmailMsg.className = "text-danger";
        divEmailMsg.hidden = false;
        return false;
    } else {
        // hola@mail.com
        // 0123456789
        const arroba = email.indexOf("@");
        const ultimopunto = email.indexOf(".");
        if (arroba < 2 || ultimopunto < arroba + 2 || ultimopunto + 2 >= email.length) {
            divEmailMsg.innerText = "El correo electronico no es valido";
            divEmailMsg.className = "text-danger";
            divEmailMsg.hidden = false;
            return false
        
        } else {
            divEmailMsg.innerText = "";
            divEmailMsg.hidden = true;
            return true;
        }
    }
}

function validarUsername() {
    const username = document.getElementById("username").value;
    const divUsernameMsg = document.getElementById("username-msg");
    if (username == "") {
        divUsernameMsg.innerText = "El nombre de usuario no puede estar vacío";
        divUsernameMsg.className = "text-danger";
        divUsernameMsg.hidden = false;
        return false;
    } else {
        if (username.length < 5 || username.length > 10) {
            divUsernameMsg.innerText = "El nombre de usuario debe tener de 5 a 10 caracteres";
            divUsernameMsg.className = "text-danger";
            divUsernameMsg.hidden = false;
            return false;
        } else {
            divUsernameMsg.innerText = "";
            divUsernameMsg.hidden = true;
            return true;
        }
    }
}

function validarPassword() {
    const password = document.getElementById("password").value;
    const divPasswordMsg = document.getElementById("password-msg");
    const rePassword = document.getElementById("re-password").value;
    const divRePasswordMsg = document.getElementById("re-password-msg");
    const chars = password.split("");
    const hasUpper = chars.some(c => c >= 'A' && c <= 'Z');
    const symbols = "!@#$%^&*()-_=+[]{};:'\",.<>?/\\|`~";
    const hasSymbol = chars.some(c => symbols.includes(c));

    if (password == "") {
        divPasswordMsg.innerText = "El campo de clave no puede estar vacío";
        divPasswordMsg.className = "text-danger";
        divPasswordMsg.hidden = false;
        return false;
    } else {
        if (password.length < 3 || password.length > 6) {
            divPasswordMsg.innerText = "la clave debe contener de 3 a 6 caracteres (incluyendo una mayúscula y un símbolo)";
            divPasswordMsg.className = "text-danger";
            divPasswordMsg.hidden = false;
            return false
    } else {
    if (!hasUpper || !hasSymbol) {
        divPasswordMsg.innerText = "La clave debe incluir al menos una mayúscula y un símbolo";
        divPasswordMsg.className = "text-danger";
        divPasswordMsg.hidden = false;
        return false;
    // checks de campo de reingreso clave
    } else {
        if (rePassword == "") {
            divRePasswordMsg.innerText = "El campo de reingreso no puede estar vacío";
            divRePasswordMsg.className = "text-danger";
            divRePasswordMsg.hidden = false;
            return false
        } else {
            if(rePassword != password) {
                divRePasswordMsg.innerText = "El reingreso no coincide con la clave";
                divRePasswordMsg.className = "text-danger";
                divRePasswordMsg.hidden = false;
        // 
        } else {
            divRePasswordMsg.innerText = "";
            divPasswordMsg.innerText = "";
            divPasswordMsg.hidden = true;
            divRePasswordMsg.hidden = true;
            return true
            
        }
    }
}
}
}
}

function validarNumero() {
    const numero = document.getElementById("cellphone").value;
    const divNumeroMsg = document.getElementById("cellphone-msg");
    const chars = numero.split("");
    const isValid = chars.every(c => (c >= '0' && c <= '9') || c === '+');
    if(numero == "") {
        divNumeroMsg.innerText = "El campo no puede estar vacío";
        divNumeroMsg.className = "text-danger";
        divNumeroMsg.hidden = false
        return false
    } else {
    if (!isValid) {
        divNumeroMsg.innerText = "El campo solo puede contener números y el símbolo +";
        divNumeroMsg.className = "text-danger"
        divNumeroMsg.hidden = false;
        return false
    } else {
    divNumeroMsg.innerText = "";
    divNumeroMsg.hidden = true;
    return true
}
}
}

function validarComuna() {
    const comuna = document.getElementById("comuna").value.trim();
    const divComunaMsg = document.getElementById("comuna-msg");
    const postalcode = document.getElementById("postalcode").value.trim();
    const divPostalcodeMsg = document.getElementById("postalcode-msg");
    const isValid = [postalcode].every(c => (c >= '0' && c <= '9'));
    const match = arrComuna.find(([nombre, codigo]) => nombre.toLowerCase() === comuna.toLowerCase() && String(codigo) === postalcode);
    if(comuna == "") {
        divComunaMsg.innerText = "El campo de comuna no puede estar vacio"
        divComunaMsg.className = "text-danger"
        divComunaMsg.hidden = false
        return false
    } else {
        if(postalcode == "") {
            divPostalcodeMsg.innerText = "El campo de codigo postal no puede estar vacio"
            divPostalcodeMsg.className = "text-danger"
            divPostalcodeMsg.hidden = false
            return false
    } else {
        if(postalcode != isValid) {
            divPostalcodeMsg.innerText = "El campo solo puede contener numeros"
            divPostalcodeMsg.className = "text-danger"
            divPostalcodeMsg.hidden = false
            return false
    } else {
        if(!match) {
            divComunaMsg.innerText = "La comuna que ingreso no coincide"
            divPostalcodeMsg.innerText = "El codigo postal que ingreso no coincide"
            divComunaMsg.className = "text-danger"
            divPostalcodeMsg.className = "text-danger"
            divComunaMsg.hidden = false
            divPostalcodeMsg.hidden = false
            return false
    } else {
        divComunaMsg.innerText = "";
        divPostalcodeMsg.innerText = "";
        divComunaMsg.hidden = true;
        divPostalcodeMsg.hidden = true;
        return true
       }
    }
}
}
}
