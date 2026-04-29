// ===== DOM ELEMENTS =====
const form = document.getElementById('bmi-form');
const heightInput = document.getElementById('height-input');
const weightInput = document.getElementById('weight-input');
const heightError = document.getElementById('height-error');
const weightError = document.getElementById('weight-error');
const resultSection = document.getElementById('result-section');
const resultCard = document.getElementById('result-card');
const bmiValue = document.getElementById('bmi-value');
const categoryText = document.getElementById('category-text');
const categoryBadge = document.getElementById('category-badge');
const healthTip = document.getElementById('health-tip');
const resetBtn = document.getElementById('reset-btn');
const unitToggle = document.getElementById('height-unit-toggle');
const unitButtons = unitToggle.querySelectorAll('.unit-btn');
const scalePointer = document.getElementById('scale-pointer');

// ===== STATE =====
let currentUnit = 'cm'; // 'cm' or 'm'

// ===== HEALTH TIPS =====
const healthTips = {
    underweight: 'You may need to gain some weight. Consider a balanced diet rich in proteins, healthy fats, and complex carbohydrates. Consult a healthcare professional for personalized advice.',
    normal: 'Great job! You are within the healthy weight range. Maintain your current lifestyle with regular exercise and a balanced diet.',
    overweight: 'You may benefit from increasing physical activity and adjusting your diet. Focus on whole foods and reducing processed sugar intake.',
    obese: 'It is recommended to consult a healthcare professional. A combination of dietary changes and regular physical activity can help improve your health.'
};

// ===== UNIT TOGGLE =====
unitButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        var unit = btn.getAttribute('data-unit');
        if (unit === currentUnit) return;

        currentUnit = unit;

        // Update active button
        unitButtons.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');

        // Move slider
        unitToggle.setAttribute('data-active', unit);

        // Update placeholder
        if (unit === 'cm') {
            heightInput.placeholder = 'Enter your height';
        } else {
            heightInput.placeholder = 'e.g. 1.70';
        }

        // Convert existing value if present
        var val = parseFloat(heightInput.value);
        if (!isNaN(val) && val > 0) {
            if (unit === 'm') {
                heightInput.value = (val / 100).toFixed(2);
            } else {
                heightInput.value = Math.round(val * 100);
            }
        }
    });
});

// ===== VALIDATION =====
function showError(element, wrapper, message) {
    element.textContent = message;
    element.classList.add('visible');
    wrapper.classList.add('shake');
    setTimeout(function() { wrapper.classList.remove('shake'); }, 400);
}

function clearError(element) {
    element.textContent = '';
    element.classList.remove('visible');
}

function validateInputs() {
    var heightVal = heightInput.value.trim();
    var weightVal = weightInput.value.trim();
    var heightWrap = heightInput.closest('.input-wrapper');
    var weightWrap = weightInput.closest('.input-wrapper');
    var valid = true;

    clearError(heightError);
    clearError(weightError);

    // Height validation
    if (heightVal === '') {
        showError(heightError, heightWrap, 'Please enter your height.');
        valid = false;
    } else if (isNaN(heightVal) || parseFloat(heightVal) <= 0) {
        showError(heightError, heightWrap, 'Height must be a positive number.');
        valid = false;
    } else {
        var h = parseFloat(heightVal);
        if (currentUnit === 'cm' && (h < 30 || h > 300)) {
            showError(heightError, heightWrap, 'Height should be between 30 and 300 cm.');
            valid = false;
        } else if (currentUnit === 'm' && (h < 0.3 || h > 3.0)) {
            showError(heightError, heightWrap, 'Height should be between 0.3 and 3.0 m.');
            valid = false;
        }
    }

    // Weight validation
    if (weightVal === '') {
        showError(weightError, weightWrap, 'Please enter your weight.');
        valid = false;
    } else if (isNaN(weightVal) || parseFloat(weightVal) <= 0) {
        showError(weightError, weightWrap, 'Weight must be a positive number.');
        valid = false;
    } else {
        var w = parseFloat(weightVal);
        if (w < 2 || w > 500) {
            showError(weightError, weightWrap, 'Weight should be between 2 and 500 kg.');
            valid = false;
        }
    }

    return valid;
}

// ===== BMI CALCULATION =====
function calculateBMI(heightVal, weightVal) {
    var heightM;
    if (currentUnit === 'cm') {
        heightM = heightVal / 100;
    } else {
        heightM = heightVal;
    }
    return weightVal / (heightM * heightM);
}

// ===== CATEGORY DETERMINATION =====
function getCategory(bmi) {
    if (bmi < 18.5) {
        return { name: 'Underweight', key: 'underweight' };
    } else if (bmi < 25) {
        return { name: 'Normal', key: 'normal' };
    } else if (bmi < 30) {
        return { name: 'Overweight', key: 'overweight' };
    } else {
        return { name: 'Obese', key: 'obese' };
    }
}

// ===== SCALE POINTER POSITION =====
function updateScalePointer(bmi) {
    // Map BMI to percentage position on the scale (10 to 40 range)
    var minBMI = 10;
    var maxBMI = 40;
    var clamped = Math.max(minBMI, Math.min(maxBMI, bmi));
    var percent = ((clamped - minBMI) / (maxBMI - minBMI)) * 100;

    scalePointer.style.left = percent + '%';
    scalePointer.classList.add('visible');
}

// ===== DISPLAY RESULT =====
function displayResult(bmi, category) {
    // Update BMI value with counting animation
    animateValue(bmiValue, 0, bmi, 600);

    // Update category
    categoryText.textContent = category.name;
    resultCard.setAttribute('data-category', category.key);

    // Update health tip
    healthTip.textContent = healthTips[category.key];

    // Show result section
    resultSection.classList.add('visible');

    // Pop-in animation
    resultCard.classList.remove('pop-in');
    // Force reflow
    void resultCard.offsetWidth;
    resultCard.classList.add('pop-in');

    // Update scale pointer
    updateScalePointer(bmi);
}

// ===== COUNTING ANIMATION =====
function animateValue(element, start, end, duration) {
    var startTime = null;
    var endVal = end;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);

        // Ease out cubic
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = start + (endVal - start) * eased;

        element.textContent = current.toFixed(2);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

// ===== FORM SUBMIT =====
form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (!validateInputs()) return;

    var height = parseFloat(heightInput.value);
    var weight = parseFloat(weightInput.value);

    var bmi = calculateBMI(height, weight);
    var rounded = Math.round(bmi * 100) / 100;
    var category = getCategory(rounded);

    displayResult(rounded, category);
});

// ===== RESET =====
resetBtn.addEventListener('click', function() {
    // Clear inputs
    heightInput.value = '';
    weightInput.value = '';

    // Clear errors
    clearError(heightError);
    clearError(weightError);

    // Hide result
    resultSection.classList.remove('visible');
    scalePointer.classList.remove('visible');

    // Reset BMI display
    bmiValue.textContent = '--';
    categoryText.textContent = '--';
    healthTip.textContent = '';
    resultCard.removeAttribute('data-category');
    resultCard.classList.remove('pop-in');

    // Focus height input
    heightInput.focus();
});

// ===== CLEAR ERRORS ON INPUT =====
heightInput.addEventListener('input', function() {
    clearError(heightError);
});

weightInput.addEventListener('input', function() {
    clearError(weightError);
});
