const cityRegex = /^[A-Za-zĄąĆćĘęŁłŃńÓóŚśŻżŹź ]{2,30}$/;

document.addEventListener("DOMContentLoaded", () => {
    initializeSectionNavigation();
    initializeLiveValidation();
    initializeFormHandlers();
});

function initializeSectionNavigation() {
    document.querySelectorAll('.section-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            showSection(targetSection);
        });
    });
}

function showSection(sectionName) {
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(`${sectionName}-section`).classList.add('active');
    
    document.querySelectorAll('.section-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
}

function initializeLiveValidation() {
    const nameInput = document.getElementById('name');
    const ageInput = document.getElementById('age');
    const cityInput = document.getElementById('city');
    
    nameInput.addEventListener('input', () => validateName());
    nameInput.addEventListener('blur', () => validateName());
    
    ageInput.addEventListener('input', () => validateAge());
    ageInput.addEventListener('blur', () => validateAge());
    ageInput.addEventListener('keydown', (e) => {
        if (e.key === 'e' || e.key === 'E' || e.key === '+' || e.key === '-') {
            e.preventDefault();
        }
    });
    
    cityInput.addEventListener('input', () => validateCity());
    cityInput.addEventListener('blur', () => validateCity());
}

function validateName(showEmptyError = false) {
    const nameInput = document.getElementById('name');
    const errorSpan = document.getElementById('name-error');
    const value = nameInput.value.trim();
    
    if (value === '') {
        if (showEmptyError) {
            showError(nameInput, errorSpan, 'Name is required.');
        } else {
            clearError(nameInput, errorSpan);
        }
        return false;
    }
    
    const startsWithCapital = /^[A-ZĄĆĘŁŃÓŚŻŹ]/.test(value);
    if (!startsWithCapital) {
        showError(nameInput, errorSpan, 'Start with a capital letter.');
        return false;
    }
    
    clearError(nameInput, errorSpan);
    return true;
}

function validateAge(showEmptyError = false) {
    const ageInput = document.getElementById('age');
    const errorSpan = document.getElementById('age-error');
    const value = ageInput.value.trim();
    
    if (value === '') {
        if (showEmptyError) {
            showError(ageInput, errorSpan, 'Age is required.');
        } else {
            clearError(ageInput, errorSpan);
        }
        return false;
    }
    
    const age = parseInt(value);
    if (isNaN(age) || age < 1 || age > 18) {
        showError(ageInput, errorSpan, 'Please enter a valid age (1-18).');
        return false;
    }
    
    clearError(ageInput, errorSpan);
    return true;
}

function validateCity(showEmptyError = false) {
    const cityInput = document.getElementById('city');
    const errorSpan = document.getElementById('city-error');
    const value = cityInput.value.trim();
    
    if (value === '') {
        if (showEmptyError) {
            showError(cityInput, errorSpan, 'City or magical land is required.');
        } else {
            clearError(cityInput, errorSpan);
        }
        return false;
    }
    
    const startsWithLowercase = /^[a-ząćęłńóśżź]/.test(value);
    const onlyLettersAndSpaces = /^[A-Za-zĄąĆćĘęŁłŃńÓóŚśŻżŹź ]+$/.test(value);
    
    if (startsWithLowercase || !onlyLettersAndSpaces) {
        showError(cityInput, errorSpan, 'Start with a capital letter. Only letters allowed.');
        return false;
    }
    
    if (value.length < 2) {
        showError(cityInput, errorSpan, 'City name is too short (min 2 characters).');
        return false;
    }
    
    clearError(cityInput, errorSpan);
    return true;
}

function showError(input, errorSpan, message) {
    const label = document.querySelector(`label[for="${input.id}"]`);
    input.classList.add('error');
    if (label) label.classList.add('error');
    errorSpan.textContent = message;
    errorSpan.classList.add('show');
}

function clearError(input, errorSpan) {
    const label = document.querySelector(`label[for="${input.id}"]`);
    input.classList.remove('error');
    if (label) label.classList.remove('error');
    errorSpan.textContent = '';
    errorSpan.classList.remove('show');
}

function initializeFormHandlers() {
    const form = document.getElementById('santaForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameValid = validateName(true);
        const ageValid = validateAge(true);
        const cityValid = validateCity(true);
        
        if (nameValid && ageValid && cityValid) {
            displayLetter();
        }
    });
    
    form.addEventListener('reset', () => {
        const nameInput = document.getElementById('name');
        const ageInput = document.getElementById('age');
        const cityInput = document.getElementById('city');
        const nameError = document.getElementById('name-error');
        const ageError = document.getElementById('age-error');
        const cityError = document.getElementById('city-error');
        
        clearError(nameInput, nameError);
        clearError(ageInput, ageError);
        clearError(cityInput, cityError);
        
        document.getElementById('letter').classList.add('hidden');
        document.querySelector('.form-wrapper').style.display = 'block';
        
        showSection('about');
    });
}

function displayLetter() {
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const city = document.getElementById('city').value.trim();
    
    const selectedPresent = document.querySelector('input[name="present"]:checked');
    const present = selectedPresent ? selectedPresent.value : '';
    
    let letterHTML = `<p>Dear Santa, I'm ${name}, ${age} years old, from ${city}.</p>`;
    if (present) {
        letterHTML += `<p>I would like to get: ${present}.</p>`;
    }
    
    document.getElementById('letter-content').innerHTML = letterHTML;
    document.getElementById('letter').classList.remove('hidden');
    
    document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
}
