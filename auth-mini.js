// MODAL CONTROL
const openModalBtn = document.getElementById('btn-register');
const openLoginBtn = document.getElementById('btn-login');
const modalBg = document.getElementById('modal-bg');
const registerModal = document.getElementById('registerModal');
const modalPassword = document.getElementById('modalPassword');
const modalLogin = document.getElementById('modalLogin');
const closeModalBtn = document.getElementById('closeModalBtn');
const closePasswordBtn = document.getElementById('closePasswordBtn');
const closeLoginBtn = document.getElementById('closeLoginBtn');

function showModal(modal) {
  modalBg.classList.add('visible');
  document.body.style.overflow = 'hidden';
  registerModal.style.display = "none";
  modalPassword.style.display = "none";
  modalLogin.style.display = "none";
  modal.style.display = "block";
}

openModalBtn.addEventListener('click', () => showModal(registerModal));
openLoginBtn.addEventListener('click', () => showModal(modalLogin));
closeModalBtn && closeModalBtn.addEventListener('click', closeAllModals);
closePasswordBtn && closePasswordBtn.addEventListener('click', closeAllModals);
closeLoginBtn && closeLoginBtn.addEventListener('click', closeAllModals);

function closeAllModals() {
  modalBg.classList.remove('visible');
  document.body.style.overflow = '';
  registerModal.style.display = "none";
  modalPassword.style.display = "none";
  modalLogin.style.display = "none";
  resetVerification();
  resetPasswordModal();
  resetLoginModal();
}

modalBg.addEventListener('click', function(e){
  if(e.target === modalBg){
    closeAllModals();
  }
});

document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' && modalBg.classList.contains('visible')) closeAllModals();
});

// Imagen de perfil
const profileContainer = document.getElementById('profileImageContainer');
const userIcon = document.getElementById('userIcon');
const profileImg = document.getElementById('profileImg');
const profileInput = document.getElementById('profileInput');
const editOverlay = document.getElementById('editOverlay');

editOverlay.addEventListener('click', () => {
  profileInput.click();
});

profileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(evt) {
      profileImg.src = evt.target.result;
      profileImg.style.display = 'block';
      userIcon.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
});

// REGISTRO CON VERIFICACIÓN 6 DÍGITOS
const emailInput = document.getElementById('email');
const verifyBtn = document.getElementById('verifyBtn');
const verificadoMsg = document.getElementById('verificadoMsg');
const codeInputs = document.getElementById('codeInputs');
const registroBtn = document.getElementById('registroBtn');
const correoVerificadoMsg = document.getElementById('correoVerificadoMsg');
const registerError = document.getElementById('registerError');
let correoVerificado = false;
let codeTimeout = null;

emailInput.addEventListener('input', () => {
  verifyBtn.disabled = !emailInput.value;
  resetVerification();
  registroBtn.disabled = true;
});

function resetVerification() {
  verificadoMsg.style.display = 'none';
  codeInputs.style.display = 'none';
  correoVerificadoMsg.style.display = 'none';
  verifyBtn.style.display = '';
  registroBtn.disabled = true;
  correoVerificado = false;
  Array.from(codeInputs.children).forEach(inp=>{
    inp.value='';
    inp.disabled=false;
    inp.classList.remove('error', 'empty');
  });
  if(codeTimeout) clearTimeout(codeTimeout);
  registerError.style.display = "none";
  registerError.textContent = "";
}

verifyBtn.addEventListener('click', () => {
  if (emailInput.value) {
    verificadoMsg.style.display = 'block';
    verifyBtn.style.display = 'none';
    codeTimeout = setTimeout(()=>{
      verificadoMsg.style.display = 'none';
      codeInputs.style.display = 'flex';
      Array.from(codeInputs.children)[0].focus();
    }, 4000);
  }
});

// Validación de código
const CORRECT_CODE = "123456";
Array.from(codeInputs.children).forEach((inp, idx, arr) => {
  inp.addEventListener('input', (e) => {
    inp.value = inp.value.replace(/[^0-9]/g, '').slice(0,1);
    if (!inp.value) {
      inp.classList.add('empty');
    } else {
      inp.classList.remove('empty');
    }
    if (inp.value && idx < arr.length - 1) {
      arr[idx+1].focus();
    }
    const codeArr = Array.from(arr);
    const code = codeArr.map(i=>i.value).join('');
    // Si hay algún campo vacío, márcalo
    codeArr.forEach(input => {
      if (!input.value) input.classList.add('empty');
    });
    // Verificar al completar los 6
    if (code.length === 6) {
      verificarCodigo(code);
    }
  });
  inp.addEventListener('blur', () => {
    if (!inp.value) inp.classList.add('empty');
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !inp.value && idx > 0) {
      arr[idx-1].focus();
    }
    if (e.key === 'Enter') {
      const code = Array.from(arr).map(i=>i.value).join('');
      if (code.length === 6) {
        verificarCodigo(code);
      }
    }
  });
});

function verificarCodigo(code) {
  const inputsArr = Array.from(codeInputs.children);
  if (code === CORRECT_CODE) {
    codeInputs.style.display = 'none';
    correoVerificadoMsg.style.display = 'block';
    registroBtn.disabled = false;
    correoVerificado = true;
    inputsArr.forEach(inp=>{inp.disabled=true; inp.classList.remove('error', 'empty');});
    correoVerificadoMsg.textContent = "¡Correo verificado exitosamente!";
    correoVerificadoMsg.style.background = "var(--accent)";
    correoVerificadoMsg.style.color = "var(--brown)";
  } else {
    inputsArr.forEach(inp=>{
      inp.classList.add('error');
      inp.value='';
    });
    setTimeout(()=>{
      inputsArr.forEach(inp=>{inp.classList.remove('error'); inp.classList.add('empty');});
      inputsArr[0].focus();
    }, 600);
  }
}

// Registro: todos los campos requeridos excepto activar 2A y la foto
const regForm = document.getElementById('regForm');
regForm.addEventListener('submit', function(e) {
  e.preventDefault();
  if (!correoVerificado) {
    registroBtn.disabled = true;
    correoVerificadoMsg.style.display = 'block';
    correoVerificadoMsg.textContent = "Verifica tu correo antes de registrarte.";
    correoVerificadoMsg.style.background = "var(--accent2)";
    correoVerificadoMsg.style.color = "#e53935";
    return;
  }
  if (!emailInput.value || !document.getElementById('username').value || !document.getElementById('birthdate').value) {
    registerError.textContent = "Completa todos los campos obligatorios.";
    registerError.style.display = "block";
    return;
  }
  showPasswordErrors = false; // Reset password error flag
  showModal(modalPassword);
});

// MODAL CONTRASEÑA
const passwordForm = document.getElementById('passwordForm');
const passwordInput = document.getElementById('password');
const password2Input = document.getElementById('password2');
const setPasswordBtn = document.getElementById('setPasswordBtn');
const passwordError = document.getElementById('passwordError');
let showPasswordErrors = false;

function resetPasswordModal() {
  passwordInput.value = "";
  password2Input.value = "";
  setPasswordBtn.disabled = false;
  passwordError.textContent = "";
  passwordError.style.display = "none";
  showPasswordErrors = false;
}

passwordInput.addEventListener('input', validatePasswordFields);
password2Input.addEventListener('input', validatePasswordFields);

function validatePasswordFields() {
  let errorMsg = "";
  let valid = true;

  if (!passwordInput.value || !password2Input.value) {
    valid = false;
    if (showPasswordErrors) errorMsg = "Completa ambos campos de contraseña.";
  }
  else if (passwordInput.value.length < 6 || password2Input.value.length < 6) {
    valid = false;
    if (showPasswordErrors) errorMsg = "La contraseña debe tener al menos 6 caracteres.";
  }
  else if (passwordInput.value !== password2Input.value) {
    valid = false;
    if (showPasswordErrors) errorMsg = "Las contraseñas no coinciden.";
  }

  setPasswordBtn.disabled = !valid;
  if (showPasswordErrors) {
    passwordError.textContent = errorMsg;
    passwordError.style.display = errorMsg ? "block" : "none";
  } else {
    passwordError.textContent = "";
    passwordError.style.display = "none";
  }
}

passwordForm.addEventListener('submit', function(e) {
  e.preventDefault();
  showPasswordErrors = true;
  validatePasswordFields();
  if (setPasswordBtn.disabled) return;
  setTimeout(()=>{
    alert('¡Registro completo!');
    closeAllModals();
  }, 100);
});

// MODAL LOGIN
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');
const loginError = document.getElementById('loginError');

function resetLoginModal() {
  loginEmail.value = "";
  loginPassword.value = "";
  loginError.textContent = "";
  loginError.style.display = "none";
}

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  if(!loginEmail.value || !loginPassword.value){
    loginError.textContent = "Completa ambos campos.";
    loginError.style.display = "block";
    return;
  }
  loginError.textContent = "";
  loginError.style.display = "none";
  setTimeout(()=>{
    alert('¡Sesión iniciada!');
    closeAllModals();
  }, 100);
});