// Main JavaScript for MediCare Pro Hospital Management System

document.addEventListener('DOMContentLoaded', function() {
    // Set current date
    setCurrentDate();
    
    // Initialize tooltips
    initializeTooltips();
    
    // Initialize popovers
    initializePopovers();
    
    // Navbar scroll effect
    handleNavbarScroll();
    
    // Smooth scroll for anchor links
    smoothScroll();
    
    // Form validation
    initializeFormValidation();
    
    // Search functionality
    initializeSearch();
    
    // Table sorting
    initializeTableSorting();
    
    // Dynamic content loading
    loadDynamicContent();
});

// Set current date in dashboard
function setCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const today = new Date().toLocaleDateString('en-US', options);
        dateElement.textContent = today;
    }
}

// Initialize Bootstrap tooltips
function initializeTooltips() {
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    if (tooltipTriggerList.length > 0) {
        tooltipTriggerList.forEach(tooltipTriggerEl => {
            new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
}

// Initialize Bootstrap popovers
function initializePopovers() {
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
    if (popoverTriggerList.length > 0) {
        popoverTriggerList.forEach(popoverTriggerEl => {
            new bootstrap.Popover(popoverTriggerEl);
        });
    }
}

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-sm');
                navbar.style.background = 'rgba(13, 110, 253, 0.98)';
            } else {
                navbar.classList.remove('shadow-sm');
                navbar.style.background = '';
            }
        });
    }
}

// Smooth scroll for anchor links
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Form validation
function initializeFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
}

// Search functionality
function initializeSearch() {
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const searchTable = this.getAttribute('data-search-table');
            if (searchTable) {
                filterTable(searchTable, searchTerm);
            }
        });
    });
}

// Filter table rows based on search term
function filterTable(tableId, searchTerm) {
    const table = document.getElementById(tableId);
    if (table) {
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    }
}

// Table sorting
function initializeTableSorting() {
    const sortableHeaders = document.querySelectorAll('.sortable');
    sortableHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const table = this.closest('table');
            const columnIndex = Array.from(this.parentElement.children).indexOf(this);
            const isAscending = !this.classList.contains('asc');
            
            // Remove sort classes from all headers
            table.querySelectorAll('th').forEach(th => {
                th.classList.remove('asc', 'desc');
            });
            
            // Add appropriate sort class
            this.classList.add(isAscending ? 'asc' : 'desc');
            
            sortTable(table, columnIndex, isAscending);
        });
    });
}

// Sort table rows
function sortTable(table, columnIndex, isAscending) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aText = a.children[columnIndex].textContent.trim();
        const bText = b.children[columnIndex].textContent.trim();
        
        // Check if values are numbers
        const aNum = parseFloat(aText);
        const bNum = parseFloat(bText);
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        }
        
        return isAscending 
            ? aText.localeCompare(bText) 
            : bText.localeCompare(aText);
    });
    
    rows.forEach(row => tbody.appendChild(row));
}

// Load dynamic content (simulated)
function loadDynamicContent() {
    // Simulate loading stats
    animateNumbers();
    
    // Load recent appointments
    loadRecentAppointments();
    
    // Load activity feed
    loadActivityFeed();
}

// Animate number counters
function animateNumbers() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    });
}

// Load recent appointments (simulated)
function loadRecentAppointments() {
    const appointmentsContainer = document.getElementById('recentAppointments');
    if (appointmentsContainer) {
        // This would normally fetch from an API
        console.log('Loading recent appointments...');
    }
}

// Load activity feed (simulated)
function loadActivityFeed() {
    const activityContainer = document.getElementById('activityFeed');
    if (activityContainer) {
        // This would normally fetch from an API
        console.log('Loading activity feed...');
    }
}

// Patient Management Functions
function addPatient(patientData) {
    // Simulate adding a patient
    console.log('Adding patient:', patientData);
    showNotification('Patient added successfully!', 'success');
}

function updatePatient(patientId, patientData) {
    // Simulate updating a patient
    console.log('Updating patient:', patientId, patientData);
    showNotification('Patient updated successfully!', 'success');
}

function deletePatient(patientId) {
    // Simulate deleting a patient
    if (confirm('Are you sure you want to delete this patient?')) {
        console.log('Deleting patient:', patientId);
        showNotification('Patient deleted successfully!', 'success');
    }
}

// Appointment Management Functions
function bookAppointment(appointmentData) {
    // Simulate booking an appointment
    console.log('Booking appointment:', appointmentData);
    showNotification('Appointment booked successfully!', 'success');
}

function cancelAppointment(appointmentId) {
    // Simulate cancelling an appointment
    if (confirm('Are you sure you want to cancel this appointment?')) {
        console.log('Cancelling appointment:', appointmentId);
        showNotification('Appointment cancelled successfully!', 'info');
    }
}

function rescheduleAppointment(appointmentId, newDateTime) {
    // Simulate rescheduling an appointment
    console.log('Rescheduling appointment:', appointmentId, newDateTime);
    showNotification('Appointment rescheduled successfully!', 'success');
}

// Doctor Management Functions
function addDoctor(doctorData) {
    // Simulate adding a doctor
    console.log('Adding doctor:', doctorData);
    showNotification('Doctor added successfully!', 'success');
}

function updateDoctorSchedule(doctorId, scheduleData) {
    // Simulate updating doctor schedule
    console.log('Updating schedule for doctor:', doctorId, scheduleData);
    showNotification('Schedule updated successfully!', 'success');
}

// Notification System
function showNotification(message, type = 'info') {
    const notificationContainer = document.getElementById('notificationContainer');
    if (!notificationContainer) {
        // Create notification container if it doesn't exist
        const container = document.createElement('div');
        container.id = 'notificationContainer';
        container.className = 'position-fixed top-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
    }
    
    const alertClass = {
        'success': 'alert-success',
        'error': 'alert-danger',
        'warning': 'alert-warning',
        'info': 'alert-info'
    }[type] || 'alert-info';
    
    const notification = document.createElement('div');
    notification.className = `alert ${alertClass} alert-dismissible fade show`;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.getElementById('notificationContainer').appendChild(notification);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Utility Functions
function formatDate(date) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

function formatTime(time) {
    const options = { hour: '2-digit', minute: '2-digit' };
    return new Date(time).toLocaleTimeString('en-US', options);
}

function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return re.test(phone);
}

// Export functions for use in other scripts
window.HospitalSystem = {
    addPatient,
    updatePatient,
    deletePatient,
    bookAppointment,
    cancelAppointment,
    rescheduleAppointment,
    addDoctor,
    updateDoctorSchedule,
    showNotification,
    formatDate,
    formatTime,
    generateId,
    validateEmail,
    validatePhone
};
