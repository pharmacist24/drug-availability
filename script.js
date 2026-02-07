// ============================================
// CONFIGURATION
// ============================================

// REPLACE THIS WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
const API_URL = "https://script.google.com/macros/s/AKfycby403iE9MsrZ1zOIxTCvWrk2HWhsRgqcKEoaiz5KUFIODxCpDR6yq9H0umww4X7G2jE/exec";

// Valid status options
const VALID_STATUSES = ['متوفر', 'غير متوفر', 'متوفر طوارئ', 'استشارية'];

// Status configurations
const STATUS_CONFIG = {
    'متوفر': {
        class: 'status-available',
        icon: 'fa-check-circle',
        label: 'متوفر - Available'
    },
    'غير متوفر': {
        class: 'status-not-available',
        icon: 'fa-times-circle',
        label: 'غير متوفر - Not Available'
    },
    'متوفر طوارئ': {
        class: 'status-emergency',
        icon: 'fa-exclamation-triangle',
        label: 'متوفر طوارئ - Emergency'
    },
    'استشارية': {
        class: 'status-consultative',
        icon: 'fa-question-circle',
        label: 'استشارية - Consultative'
    }
};

// Global state
let allDrugs = [];
let filteredDrugs = [];

// ============================================
// INITIALIZATION
// ============================================

// Load drugs when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadDrugs();
});

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetch all drugs from Google Sheets
 */
async function loadDrugs() {
    showLoading(true);
    try {
        const response = await fetch(API_URL);
        const text = await response.text();

        // Try to parse JSON
        let data;
        try {
            data = JSON.parse(text);
        } catch (e) {
            console.error('Parse error:', e);
            console.error('Response text:', text);
            throw new Error('Invalid JSON response');
        }

        if (data.success && data.data) {
            allDrugs = data.data;
            filteredDrugs = [...allDrugs];
            renderDrugs();
            updateStats();
            showToast('تم تحميل البيانات بنجاح - Data loaded successfully', 'success');
        } else {
            throw new Error(data.error || 'Failed to load data');
        }
    } catch (error) {
        console.error('Error loading drugs:', error);
        showToast('خطأ في تحميل البيانات - Error loading data', 'error');
        // Show sample data for demo if API fails
        showSampleData();
    } finally {
        showLoading(false);
    }
}

/**
 * Update drug status automatically
 */
async function updateStatus(drugId, newStatus) {
    if (!VALID_STATUSES.includes(newStatus)) {
        showToast('حالة غير صالحة - Invalid status', 'error');
        return;
    }

    // Show updating indicator
    const selectElement = document.getElementById(`status-${drugId}`);
    if (selectElement) {
        selectElement.disabled = true;
        selectElement.style.opacity = '0.6';
    }

    try {
        // Use form data for Google Apps Script
        const formData = new FormData();
        formData.append('action', 'updateStatus');
        formData.append('id', drugId);
        formData.append('status', newStatus);

        const response = await fetch(API_URL, {
            method: 'POST',
            body: formData
        });

        const text = await response.text();
        let data;

        try {
            data = JSON.parse(text);
        } catch (e) {
            console.error('Parse error:', e);
            console.error('Response text:', text);
            throw new Error('Invalid JSON response');
        }

        if (data.success && data.data) {
            // Update local state
            const index = allDrugs.findIndex(drug => drug.id === drugId);
            if (index !== -1) {
                allDrugs[index] = data.data;
                filteredDrugs = [...allDrugs];
                renderDrugs();
                updateStats();
            }

            showToast('تم تحديث الحالة بنجاح - Status updated successfully', 'success');
        } else {
            throw new Error(data.error || 'Failed to update status');
        }
    } catch (error) {
        console.error('Error updating status:', error);
        showToast('خطأ في تحديث الحالة - Error updating status: ' + error.message, 'error');

        // Revert the select to original value on error
        if (selectElement) {
            const originalDrug = allDrugs.find(drug => drug.id === drugId);
            if (originalDrug) {
                selectElement.value = originalDrug.status;
            }
        }
    } finally {
        // Re-enable select
        if (selectElement) {
            selectElement.disabled = false;
            selectElement.style.opacity = '1';
        }
    }
}

// ============================================
// UI FUNCTIONS
// ============================================

/**
 * Render drugs as cards
 */
function renderDrugs() {
    const drugsGrid = document.getElementById('drugsGrid');
    const noResults = document.getElementById('noResults');

    if (filteredDrugs.length === 0) {
        drugsGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    drugsGrid.innerHTML = filteredDrugs.map(drug => {
        const statusConfig = STATUS_CONFIG[drug.status] || STATUS_CONFIG['متوفر'];
        const statusOptions = VALID_STATUSES.map(status =>
            `<option value="${status}" ${status === drug.status ? 'selected' : ''}>${status}</option>`
        ).join('');

        return `
            <div class="drug-card ${statusConfig.class}">
                <div class="drug-header">
                    <div class="drug-name" dir="ltr">${escapeHtml(drug.name)}</div>
                    <span class="drug-id">#${drug.id}</span>
                </div>

                <div class="drug-status ${statusConfig.class}">
                    <i class="fas ${statusConfig.icon}"></i>
                    <span>${drug.status}</span>
                </div>

                <div class="drug-select-wrapper">
                    <select
                        class="drug-select"
                        id="status-${drug.id}"
                        onchange="updateStatus('${drug.id}', this.value)"
                    >
                        ${statusOptions}
                    </select>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Filter drugs by search query
 */
function filterDrugs() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.toLowerCase().trim();

    if (!query) {
        filteredDrugs = [...allDrugs];
    } else {
        filteredDrugs = allDrugs.filter(drug =>
            drug.name.toLowerCase().includes(query)
        );
    }

    renderDrugs();
}

/**
 * Update statistics
 */
function updateStats() {
    const stats = {
        available: 0,
        notAvailable: 0,
        emergency: 0,
        consultative: 0
    };

    allDrugs.forEach(drug => {
        if (drug.status === 'متوفر') stats.available++;
        else if (drug.status === 'غير متوفر') stats.notAvailable++;
        else if (drug.status === 'متوفر طوارئ') stats.emergency++;
        else if (drug.status === 'استشارية') stats.consultative++;
    });

    // Update stats with animation
    animateNumber('availableCount', stats.available);
    animateNumber('notAvailableCount', stats.notAvailable);
    animateNumber('emergencyCount', stats.emergency);
    animateNumber('consultativeCount', stats.consultative);
}

/**
 * Animate number change
 */
function animateNumber(elementId, targetValue) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const currentValue = parseInt(element.textContent) || 0;
    const duration = 500;
    const steps = 20;
    const increment = (targetValue - currentValue) / steps;
    let step = 0;

    const timer = setInterval(() => {
        step++;
        const newValue = Math.round(currentValue + (increment * step));
        element.textContent = newValue;

        if (step >= steps) {
            clearInterval(timer);
            element.textContent = targetValue;
        }
    }, duration / steps);
}

/**
 * Show/hide loading indicator
 */
function showLoading(show) {
    const loading = document.getElementById('loadingIndicator');
    const drugsGrid = document.getElementById('drugsGrid');

    if (show) {
        loading.style.display = 'block';
        drugsGrid.style.display = 'none';
    } else {
        loading.style.display = 'none';
        drugsGrid.style.display = 'grid';
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.className = `toast ${type} active`;

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

/**
 * Show sample data for demo purposes
 */
function showSampleData() {
    allDrugs = [
        { id: '1', name: 'Paracetamol 500mg', status: 'متوفر' },
        { id: '2', name: 'Ibuprofen 400mg', status: 'متوفر' },
        { id: '3', name: 'Amoxicillin 500mg', status: 'متوفر طوارئ' },
        { id: '4', name: 'Omeprazole 20mg', status: 'متوفر' },
        { id: '5', name: 'Metformin 500mg', status: 'غير متوفر' },
        { id: '6', name: 'Losartan 50mg', status: 'متوفر' },
        { id: '7', name: 'Atorvastatin 20mg', status: 'استشارية' },
        { id: '8', name: 'Citalopram 20mg', status: 'متوفر' },
        { id: '9', name: 'Diclofenac 50mg', status: 'متوفر' },
        { id: '10', name: 'Ranitidine 150mg', status: 'غير متوفر' },
        { id: '11', name: 'Aspirin 100mg', status: 'متوفر طوارئ' },
        { id: '12', name: 'Lisinopril 10mg', status: 'استشارية' }
    ];
    filteredDrugs = [...allDrugs];
    renderDrugs();
    updateStats();
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Auto-refresh every 5 minutes
setInterval(() => {
    loadDrugs();
}, 5 * 60 * 1000);
