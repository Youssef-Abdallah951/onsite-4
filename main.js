let dark_mode = document.getElementById('darkToggle')
let app$1 = document.getElementById('app-1')
let app$2= document.getElementById('app-2')
dark_mode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode')
    if (document.body.classList.contains('dark-mode') === true) {
        app$1.style.display = "none";
        app$2.style.display = "block";

    }
    {
        app$1.style.display="block"   
        app$2.style.display="none"   
    }
})
let button_form = document.getElementById('btn-form')
button_form.addEventListener('click', (event) => {
    event.preventDefault()
})
let button = document.getElementById('btn-form')
button.addEventListener('click', () => {
    let first_name = document.getElementById('f-name').value
    let last_name = document.getElementById('l-name').value
    let email = document.getElementById('email').value
    let phone = document.getElementById('phone').value
    let message = document.getElementById('m-1').value
    let textarea = document.getElementById('m-2').value

    let error_first_name=document.getElementById('r-1')
    let error_last_name=document.getElementById('r-2')
    let error_email=document.getElementById('r-3')
    let error_phone=document.getElementById('r-4')
    let error_message=document.getElementById('r-5')
    let error_textarea=document.getElementById('r-6')
    error_first_name.textContent=""
    error_last_name.textContent=""
    error_email.textContent=""
    error_phone.textContent=""
    error_message.textContent=""
    error_textarea.textContent=""
    if (first_name == '') {
        error_first_name.textContent="enter first username"
    }
    if (last_name == '') {
        error_last_name.textContent="enter last username"
    }
    if (email == '') {
        error_email.textContent="enter email"
    }
    else if (email.indexOf('@')===-1 || email.indexOf('.')===-1){
        error_email.textContent="enter valid email with (@ / .)"
    }
    if (phone == '') {
        error_phone.textContent="enter phone"
    }
    if (message == '') {
        error_message.textContent="enter message"
    }
    if (textarea == '') {
        error_textarea.textContent="enter content"
    }
})