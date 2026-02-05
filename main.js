function formvalidation(){
    let a = document.getElementById('first_name').value.trim();
    let b = document.getElementById('last_name').value.trim();
    let c = document.getElementById('phone_number').value.trim();
    let d = document.getElementById('email').value.trim();
    let e = document.getElementById('user_name').value.trim();
    let f = document.getElementById('password').value.trim();

     if (a !== '' && b !== '' &&  c.length == 11 && d.includes('@') && d.includes('.') && e !== '' && f !== ''){
        window.alert('Successful');
     }
     else{
        window.alert('Please fill out all field');
     }

}





