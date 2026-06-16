// Character sets for password generation
const CHARACTER_SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

const PASSWORD_LENGTH = 15;

// Generate a random password
function generatePassword() {
    const allCharacters = 
        CHARACTER_SETS.uppercase + 
        CHARACTER_SETS.lowercase + 
        CHARACTER_SETS.numbers + 
        CHARACTER_SETS.symbols;
    
    let password = '';
    
    for (let i = 0; i < PASSWORD_LENGTH; i++) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password += allCharacters[randomIndex];
    }
    
    return password;
}

// Generate both passwords and display them
function generatePasswords() {
    const password1 = generatePassword();
    const password2 = generatePassword();
    
    document.getElementById('password1').value = password1;
    document.getElementById('password2').value = password2;
}
