// Dashboard JavaScript
let currentTheme = 'light';
let demoMode = false;
let currentSection = 'analytics';
let charts = {};
let currentUser = null;

// System theme detection
function getSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

// Check if system theme preference is available
function isSystemThemeSupported() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches !== undefined;
}

// Watch for system theme changes
function watchSystemTheme() {
    if (isSystemThemeSupported()) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        // Listen for theme changes
        mediaQuery.addEventListener('change', function(e) {
            const newTheme = e.matches ? 'dark' : 'light';
            if (currentTheme !== newTheme) {
                currentTheme = newTheme;
                setTheme(currentTheme);
                showNotification(`تم تغيير الثيم تلقائياً إلى ${newTheme === 'dark' ? 'الداكن' : 'الفاتح'}`, 'info');
            }
        });
    }
}

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication first
    if (!checkAuthentication()) {
        window.location.href = 'login.html';
        return;
    }
    
    // Initialize translations first
    if (window.translations) {
        window.translations.updatePageLanguage();
        updateLanguageButtons();
    }
    
    initializeDashboard();
    loadDemoData();
    initializeCharts();
    setupEventListeners();
    setupUserInterface();
});

// Check user authentication
function checkAuthentication() {
    const localSession = localStorage.getItem('skylineSession');
    const sessionSession = sessionStorage.getItem('skylineSession');
    
    if (localSession) {
        currentUser = JSON.parse(localSession);
        return true;
    } else if (sessionSession) {
        currentUser = JSON.parse(sessionSession);
        return true;
    }
    
    return false;
}

// Get current session
function getSession() {
    const localSession = localStorage.getItem('skylineSession');
    const sessionSession = sessionStorage.getItem('skylineSession');
    
    if (localSession) {
        return JSON.parse(localSession);
    } else if (sessionSession) {
        return JSON.parse(sessionSession);
    }
    
    return null;
}

// Check if user has permission
function hasPermission(permission) {
    return currentUser && currentUser.permissions.includes(permission);
}

// Get translated text
function getTranslatedText(key) {
    return window.translations ? window.translations.t(key) : key;
}

// Clear session and logout
function logout() {
    localStorage.removeItem('skylineSession');
    sessionStorage.removeItem('skylineSession');
    window.location.href = 'login.html';
}

// Setup user interface based on permissions
function setupUserInterface() {
    if (!currentUser) return;
    
    // Update user name in header
    const userNameElement = document.querySelector('.user-name');
    if (userNameElement) {
        userNameElement.textContent = currentUser.name;
    }
    
    // Hide menu items based on permissions
    const menuItems = {
        'users': 'users',
        'analytics': 'analytics', 
        'payments': 'payments',
        'settings': 'settings'
    };
    
    Object.keys(menuItems).forEach(menuKey => {
        const permission = menuItems[menuKey];
        const menuItem = document.querySelector(`[onclick="showSection('${menuKey}')"]`).parentElement;
        
        if (!hasPermission(permission)) {
            menuItem.style.display = 'none';
        }
    });
    
    // Add logout functionality to user menu
    setupLogoutMenu();
    
    // Setup permission-based UI elements
    setupPermissionBasedUI();
}

// Setup permission-based UI elements
function setupPermissionBasedUI() {
    // Hide add user button for non-admin users
    const addUserBtn = document.getElementById('addUserBtn');
    if (addUserBtn && !hasPermission('users')) {
        addUserBtn.style.display = 'none';
    }
    
    // Add permission checks to section navigation
    const originalShowSection = window.showSection;
    window.showSection = function(sectionName) {
        // Check if user has permission to access this section
        if (!hasPermission(sectionName)) {
            alert(getTranslatedText('noPermission'));
            return;
        }
        
        // Call original function
        originalShowSection(sectionName);
    };
}

// Initialize Dashboard
function initializeDashboard() {
    // Initialize theme based on system preference
    initializeTheme();
    
    // Load initial data
    loadUsersData();
    initializePages();
    loadPaymentsData();
    loadActivityData();
    generateCalendar();
    
    // Initialize chatbot
    initializeChatbot();
    
    // Initialize demo button
    initializeDemoButton();
    
    // Load demo mode state
    loadDemoModeState();
    
    // Show default section (dashboard)
    showSection('dashboard');
    
    // Setup analytics date picker
    setupAnalyticsDatePicker();
    
    // Watch for system theme changes
    watchSystemTheme();
}

// Theme Management
function initializeTheme() {
    // Check if user has a saved theme preference
    const savedTheme = localStorage.getItem('skylineTheme');
    
    if (savedTheme) {
        // Use saved theme preference
        currentTheme = savedTheme;
    } else if (isSystemThemeSupported()) {
        // Use system theme preference
        currentTheme = getSystemTheme();
    }
    
    // Apply the theme
    setTheme(currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(currentTheme);
    
    // Save theme preference
    localStorage.setItem('skylineTheme', currentTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const themeIcon = document.getElementById('theme-icon');
    const themeToggle = document.getElementById('themeToggle');
    
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-moon';
        if (themeToggle) {
            themeToggle.checked = true;
        }
    } else {
        themeIcon.className = 'fas fa-sun';
        if (themeToggle) {
            themeToggle.checked = false;
        }
    }
    
    // Update chart colors for theme
    updateChartColors();
    
    // Force update chart elements after theme change
    setTimeout(() => {
        updateChartColors();
    }, 200);
    

}

// Update chart colors based on current theme
function updateChartColors() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const textColor = currentTheme === 'dark' ? '#ffffff' : '#1e293b';
    
    // Update existing charts if they exist
    if (window.visitsChart) {
        window.visitsChart.options.plugins.legend.labels.color = textColor;
        window.visitsChart.options.scales.x.ticks.color = textColor;
        window.visitsChart.options.scales.y.ticks.color = textColor;
        window.visitsChart.update();
    }
    
    if (window.sourcesChart) {
        window.sourcesChart.options.plugins.legend.labels.color = textColor;
        window.sourcesChart.update();
    }
    
    if (window.revenueChart) {
        window.revenueChart.options.plugins.legend.labels.color = textColor;
        window.revenueChart.options.scales.x.ticks.color = textColor;
        window.revenueChart.options.scales.y.ticks.color = textColor;
        window.revenueChart.update();
    }
    
    if (window.usersChart) {
        window.usersChart.options.plugins.legend.labels.color = textColor;
        window.usersChart.options.scales.x.ticks.color = textColor;
        window.usersChart.options.scales.y.ticks.color = textColor;
        window.usersChart.update();
    }
    
    // Update charts object if it exists
    if (window.charts) {
        Object.values(window.charts).forEach(chart => {
            if (chart && chart.options) {
                if (chart.options.plugins && chart.options.plugins.legend) {
                    chart.options.plugins.legend.labels.color = textColor;
                }
                if (chart.options.scales) {
                    if (chart.options.scales.x && chart.options.scales.x.ticks) {
                        chart.options.scales.x.ticks.color = textColor;
                    }
                    if (chart.options.scales.y && chart.options.scales.y.ticks) {
                        chart.options.scales.y.ticks.color = textColor;
                    }
                }
                chart.update();
            }
        });
    }
    
    // Force update chart elements with CSS
    setTimeout(() => {
        const chartElements = document.querySelectorAll('canvas, .chartjs-render-monitor, .chartjs-chart');
        const analyticsElements = document.querySelectorAll('.analytics-grid, .analytics-grid *, .analytics-card, .analytics-card *');
        
        chartElements.forEach(element => {
            if (currentTheme === 'light') {
                element.style.color = '#1e293b';
            } else {
                element.style.color = '#ffffff';
            }
        });
        
        analyticsElements.forEach(element => {
            if (currentTheme === 'light') {
                element.style.color = '#1e293b';
            } else {
                element.style.color = '#ffffff';
            }
        });
    }, 100);
}

// Reset theme to system preference
function resetToSystemTheme() {
    if (isSystemThemeSupported()) {
        currentTheme = getSystemTheme();
        setTheme(currentTheme);
        localStorage.removeItem('skylineTheme'); // Remove saved preference
        showNotification('تم إعادة تعيين الثيم إلى إعدادات النظام', 'success');
    } else {
        showNotification('لا يمكن اكتشاف إعدادات ثيم النظام', 'warning');
    }
}

// Sidebar Management
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

// Section Navigation
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[onclick="showSection('${sectionName}')"]`).parentElement;
    activeNavItem.classList.add('active');
    
    // Update breadcrumb
    updateBreadcrumb(sectionName);
    
    // Initialize analytics charts if showing analytics section
    if (sectionName === 'analytics') {
        setTimeout(() => {
            initializeAnalyticsCharts();
        }, 100);
    }
    
    currentSection = sectionName;
}

function updateBreadcrumb(sectionName) {
    const breadcrumb = document.getElementById('current-page');
    const sectionNames = {
        'dashboard': getTranslatedText('dashboard'),
        'users': getTranslatedText('users'),
        'pages': getTranslatedText('pages'),
        'analytics': getTranslatedText('analytics'),
        'calendar': getTranslatedText('calendar'),
        'payments': getTranslatedText('payments'),
        'settings': getTranslatedText('settings')
    };
    
    breadcrumb.textContent = sectionNames[sectionName] || sectionName;
}

// Demo Mode Toggle
function toggleDemoMode() {
    const demoModeCheckbox = document.getElementById('demoMode');
    const demoToggleSwitch = document.getElementById('demoToggleSwitch');
    
    // Determine which toggle was clicked
    let isChecked = false;
    if (demoModeCheckbox && demoModeCheckbox.checked !== undefined) {
        isChecked = demoModeCheckbox.checked;
    } else if (demoToggleSwitch && demoToggleSwitch.checked !== undefined) {
        isChecked = demoToggleSwitch.checked;
    }
    
    // Update demo mode state
    demoMode = isChecked;
    
    // Sync both toggles
    if (demoModeCheckbox) {
        demoModeCheckbox.checked = isChecked;
    }
    if (demoToggleSwitch) {
        demoToggleSwitch.checked = isChecked;
    }
    
    // Update data based on mode
    updateDemoData();
    
    // Show notification
    if (demoMode) {
        showNotification('تم تفعيل الوضع التجريبي - البيانات التجريبية مفعلة', 'success');
        document.body.classList.add('demo-mode-active');
    } else {
        showNotification('تم إلغاء الوضع التجريبي - البيانات الحقيقية مفعلة', 'info');
        document.body.classList.remove('demo-mode-active');
    }
    
    // Save state to localStorage
    localStorage.setItem('demoMode', demoMode ? 'true' : 'false');
    
    // Add visual feedback
    const demoBtn = document.getElementById('floatingDemoBtn');
    if (demoBtn) {
        if (demoMode) {
            demoBtn.classList.add('demo-active');
        } else {
            demoBtn.classList.remove('demo-active');
        }
    }
}

// Load demo mode state from localStorage
function loadDemoModeState() {
    const savedDemoMode = localStorage.getItem('demoMode');
    if (savedDemoMode !== null) {
        demoMode = savedDemoMode === 'true';
        
        // Update toggles
        const demoModeCheckbox = document.getElementById('demoMode');
        const demoToggleSwitch = document.getElementById('demoToggleSwitch');
        
        if (demoModeCheckbox) {
            demoModeCheckbox.checked = demoMode;
        }
        if (demoToggleSwitch) {
            demoToggleSwitch.checked = demoMode;
        }
        
        // Update data
        updateDemoData();
    }
}

function updateDemoData() {
    if (demoMode) {
        // Demo data - بيانات تجريبية
        const demoData = {
            users: '5,234',
            revenue: '$67,890',
            views: '156,789',
            growth: '34.2%'
        };
        
        // Update stats
        const usersElement = document.getElementById('users-count');
        const revenueElement = document.getElementById('revenue-count');
        const viewsElement = document.getElementById('views-count');
        const growthElement = document.getElementById('growth-count');
        
        if (usersElement) usersElement.textContent = demoData.users;
        if (revenueElement) revenueElement.textContent = demoData.revenue;
        if (viewsElement) viewsElement.textContent = demoData.views;
        if (growthElement) growthElement.textContent = demoData.growth;
        
        // Update demo mode indicator
        document.body.classList.add('demo-mode-active');
        
    } else {
        // Real data - البيانات الحقيقية
        const realData = {
            users: '2,847',
            revenue: '$45,231',
            views: '89,234',
            growth: '23.5%'
        };
        
        // Update stats
        const usersElement = document.getElementById('users-count');
        const revenueElement = document.getElementById('revenue-count');
        const viewsElement = document.getElementById('views-count');
        const growthElement = document.getElementById('growth-count');
        
        if (usersElement) usersElement.textContent = realData.users;
        if (revenueElement) revenueElement.textContent = realData.revenue;
        if (viewsElement) viewsElement.textContent = realData.views;
        if (growthElement) growthElement.textContent = realData.growth;
        
        // Remove demo mode indicator
        document.body.classList.remove('demo-mode-active');
    }
    
    // Update charts
    updateCharts();
}

// Charts Management
function initializeCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        charts.revenue = new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                datasets: [{
                    label: 'الإيرادات',
                    data: [12000, 19000, 15000, 25000, 22000, 30000],
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: '#0ea5e9',
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: true,
                        callbacks: {
                            title: function(context) {
                                return context[0].label;
                            },
                            label: function(context) {
                                return 'الإيرادات: $' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                elements: {
                    point: {
                        hoverRadius: 8,
                        radius: 4,
                        backgroundColor: '#0ea5e9',
                        borderColor: 'white',
                        borderWidth: 2
                    },
                    line: {
                        borderWidth: 3,
                        tension: 0.4
                    }
                }
            }
        });
    }
    
    // Users Chart
    const usersCtx = document.getElementById('usersChart');
    if (usersCtx) {
        charts.users = new Chart(usersCtx, {
            type: 'doughnut',
            data: {
                labels: ['مستخدمين نشطين', 'مستخدمين جدد', 'مستخدمين غير نشطين'],
                datasets: [{
                    data: [65, 20, 15],
                    backgroundColor: ['#0ea5e9', '#22c55e', '#f59e0b'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: '#0ea5e9',
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Analytics Charts
    initializeAnalyticsCharts();
    
    // Update chart colors based on current theme
    updateChartColors();
}

function initializeAnalyticsCharts() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const textColor = currentTheme === 'dark' ? '#ffffff' : '#1e293b';
    
    // Visits Chart
    const visitsCtx = document.getElementById('visitsChart');
    if (visitsCtx) {
        try {
            charts.visits = new Chart(visitsCtx, {
                type: 'bar',
                data: {
                    labels: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
                    datasets: [{
                        label: 'الزيارات',
                        data: [1200, 1900, 1500, 2500, 2200, 3000, 2800],
                        backgroundColor: '#0ea5e9',
                        borderColor: '#0ea5e9',
                        borderWidth: 1,
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            enabled: true,
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            titleColor: 'white',
                            bodyColor: 'white',
                            borderColor: '#0ea5e9',
                            borderWidth: 1,
                            cornerRadius: 8,
                            displayColors: true,
                            callbacks: {
                                title: function(context) {
                                    return context[0].label;
                                },
                                label: function(context) {
                                    return 'الزيارات: ' + context.parsed.y.toLocaleString();
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(0, 0, 0, 0.1)',
                                drawBorder: false
                            },
                            ticks: {
                                color: textColor,
                                font: {
                                    size: 12
                                }
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: textColor,
                                font: {
                                    size: 12
                                }
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error initializing visits chart:', error);
        }
    }
    
    // Sources Chart
    const sourcesCtx = document.getElementById('sourcesChart');
    if (sourcesCtx) {
        try {
            charts.sources = new Chart(sourcesCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Google', 'Facebook', 'Twitter', 'Direct', 'Instagram'],
                    datasets: [{
                        data: [35, 25, 15, 15, 10],
                        backgroundColor: [
                            '#0ea5e9',
                            '#22c55e', 
                            '#f59e0b',
                            '#8b5cf6',
                            '#ec4899'
                        ],
                        borderWidth: 2,
                        borderColor: 'var(--bg-primary)'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: textColor,
                                font: {
                                    size: 12
                                },
                                usePointStyle: true,
                                padding: 20
                            }
                        },
                        tooltip: {
                            enabled: true,
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            titleColor: 'white',
                            bodyColor: 'white',
                            borderColor: '#0ea5e9',
                            borderWidth: 1,
                            cornerRadius: 8,
                            displayColors: true,
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.parsed;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    return `${label}: ${value} (${percentage}%)`;
                                }
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error initializing sources chart:', error);
        }
    }
}

function updateCharts() {
    if (demoMode) {
        // Demo data for charts
        if (charts.revenue) {
            charts.revenue.data.datasets[0].data = [15000, 25000, 20000, 35000, 30000, 45000];
            charts.revenue.update();
        }
    } else {
        // Real data for charts
        if (charts.revenue) {
            charts.revenue.data.datasets[0].data = [12000, 19000, 15000, 25000, 22000, 30000];
            charts.revenue.update();
        }
    }
}

function updateChartColors() {
    // Update chart colors based on theme
    const isDark = currentTheme === 'dark';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    
    Object.values(charts).forEach(chart => {
        if (chart && chart.options && chart.options.scales) {
            chart.options.scales.y.grid.color = gridColor;
        }
        if (chart) {
            chart.update();
        }
    });
}

// Analytics Date Filter Function
function applyAnalyticsFilter() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (startDate && endDate) {
        // Simulate loading new data based on date range
        console.log('Filtering analytics data from', startDate, 'to', endDate);
        
        // Update visits chart with new data
        if (charts.visits) {
            const newData = generateRandomData(7, 1000, 4000);
            charts.visits.data.datasets[0].data = newData;
            charts.visits.update();
        }
        
        // Update sources chart with new data
        if (charts.sources) {
            const newSourcesData = generateRandomData(5, 5, 40);
            charts.sources.data.datasets[0].data = newSourcesData;
            charts.sources.update();
        }
        
        showNotification('تم تحديث البيانات بنجاح', 'success');
    } else {
        showNotification('يرجى اختيار تاريخ البداية والنهاية', 'warning');
    }
}

// Generate random data for charts
function generateRandomData(count, min, max) {
    return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

// Setup Analytics Date Picker
function setupAnalyticsDatePicker() {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const applyBtn = document.querySelector('.apply-btn');
    
    if (startDate && endDate) {
        // Set default dates (last 30 days)
        const today = new Date();
        const thirtyDaysAgo = new Date(today.getTime() - (30 * 24 * 60 * 60 * 1000));
        
        startDate.value = thirtyDaysAgo.toISOString().split('T')[0];
        endDate.value = today.toISOString().split('T')[0];
        
        // Add event listeners
        if (applyBtn) {
            applyBtn.addEventListener('click', applyAnalyticsFilter);
        }
        
        // Add enter key support
        [startDate, endDate].forEach(input => {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    applyAnalyticsFilter();
                }
            });
        });
    }
}

// Data Loading Functions
function loadUsersData() {
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    
    const usersData = [
        { name: currentLang === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed', email: 'ahmed@example.com', role: currentLang === 'ar' ? 'مدير' : 'Manager', status: currentLang === 'ar' ? 'نشط' : 'Active', date: '2024-01-15' },
        { name: currentLang === 'ar' ? 'فاطمة علي' : 'Fatima Ali', email: 'fatima@example.com', role: currentLang === 'ar' ? 'محرر' : 'Editor', status: currentLang === 'ar' ? 'نشط' : 'Active', date: '2024-02-20' },
        { name: currentLang === 'ar' ? 'محمد حسن' : 'Mohamed Hassan', email: 'mohamed@example.com', role: currentLang === 'ar' ? 'مستخدم' : 'User', status: currentLang === 'ar' ? 'غير نشط' : 'Inactive', date: '2024-03-10' },
        { name: currentLang === 'ar' ? 'سارة أحمد' : 'Sara Ahmed', email: 'sara@example.com', role: currentLang === 'ar' ? 'محرر' : 'Editor', status: currentLang === 'ar' ? 'نشط' : 'Active', date: '2024-04-05' }
    ];
    
    const tbody = document.getElementById('usersTableBody');
    if (tbody) {
        tbody.innerHTML = usersData.map(user => `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="role-badge ${user.role.toLowerCase()}">${user.role}</span></td>
                <td><span class="status-badge ${user.status === (currentLang === 'ar' ? 'نشط' : 'Active') ? 'active' : 'inactive'}">${user.status}</span></td>
                <td>${user.date}</td>
                <td>
                    <button class="action-btn" onclick="editUser('${user.email}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteUser('${user.email}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
        
        // Update language for users table
        if (window.translations && typeof window.translations.updatePageLanguage === 'function') {
            // Update table headers
            const tableHeaders = tbody.closest('.table-container').querySelectorAll('th[data-translate]');
            tableHeaders.forEach(header => {
                const key = header.getAttribute('data-translate');
                if (key) {
                    header.textContent = window.translations.t(key);
                }
            });
            
            // Update table rows
            const rows = tbody.querySelectorAll('tr');
            rows.forEach(row => {
                // Update user names
                const nameCell = row.querySelector('td:first-child');
                if (nameCell) {
                    const name = nameCell.textContent;
                    if (name === 'Ahmed Mohamed') {
                        nameCell.textContent = currentLang === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed';
                    } else if (name === 'Fatima Ali') {
                        nameCell.textContent = currentLang === 'ar' ? 'فاطمة علي' : 'Fatima Ali';
                    } else if (name === 'Mohamed Hassan') {
                        nameCell.textContent = currentLang === 'ar' ? 'محمد حسن' : 'Mohamed Hassan';
                    } else if (name === 'Sara Ahmed') {
                        nameCell.textContent = currentLang === 'ar' ? 'سارة أحمد' : 'Sara Ahmed';
                    } else if (name === 'أحمد محمد') {
                        nameCell.textContent = currentLang === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed';
                    } else if (name === 'فاطمة علي') {
                        nameCell.textContent = currentLang === 'ar' ? 'فاطمة علي' : 'Fatima Ali';
                    } else if (name === 'محمد حسن') {
                        nameCell.textContent = currentLang === 'ar' ? 'محمد حسن' : 'Mohamed Hassan';
                    } else if (name === 'سارة أحمد') {
                        nameCell.textContent = currentLang === 'ar' ? 'سارة أحمد' : 'Sara Ahmed';
                    }
                }
                
                // Update role badges
                const roleCell = row.querySelector('td:nth-child(3)');
                if (roleCell) {
                    const roleBadge = roleCell.querySelector('.role-badge');
                    if (roleBadge) {
                        const role = roleBadge.textContent;
                        if (role === 'Manager') {
                            roleBadge.textContent = currentLang === 'ar' ? 'مدير' : 'Manager';
                        } else if (role === 'Editor') {
                            roleBadge.textContent = currentLang === 'ar' ? 'محرر' : 'Editor';
                        } else if (role === 'User') {
                            roleBadge.textContent = currentLang === 'ar' ? 'مستخدم' : 'User';
                        } else if (role === 'مدير') {
                            roleBadge.textContent = currentLang === 'ar' ? 'مدير' : 'Manager';
                        } else if (role === 'محرر') {
                            roleBadge.textContent = currentLang === 'ar' ? 'محرر' : 'Editor';
                        } else if (role === 'مستخدم') {
                            roleBadge.textContent = currentLang === 'ar' ? 'مستخدم' : 'User';
                        }
                    }
                }
                
                // Update status badges
                const statusCell = row.querySelector('td:nth-child(4)');
                if (statusCell) {
                    const statusBadge = statusCell.querySelector('.status-badge');
                    if (statusBadge) {
                        const status = statusBadge.textContent;
                        if (status === 'Active') {
                            statusBadge.textContent = currentLang === 'ar' ? 'نشط' : 'Active';
                        } else if (status === 'Inactive') {
                            statusBadge.textContent = currentLang === 'ar' ? 'غير نشط' : 'Inactive';
                        } else if (status === 'نشط') {
                            statusBadge.textContent = currentLang === 'ar' ? 'نشط' : 'Active';
                        } else if (status === 'غير نشط') {
                            statusBadge.textContent = currentLang === 'ar' ? 'غير نشط' : 'Inactive';
                        }
                    }
                }
            });
        }
    }
}

function loadPagesData() {
    const pagesData = [
        { title: 'الصفحة الرئيسية', status: getTranslatedText('published'), views: 1250, date: '2024-01-15' },
        { title: 'من نحن', status: getTranslatedText('draft'), views: 0, date: '2024-02-20' },
        { title: 'خدماتنا', status: getTranslatedText('published'), views: 890, date: '2024-03-10' },
        { title: 'اتصل بنا', status: getTranslatedText('published'), views: 567, date: '2024-04-05' }
    ];
    
    const grid = document.getElementById('pagesGrid');
    if (grid) {
        grid.innerHTML = pagesData.map(page => `
            <div class="page-card">
                <div class="page-header">
                    <h3>${page.title}</h3>
                    <span class="status-badge ${page.status === getTranslatedText('published') ? 'published' : 'draft'}">${page.status}</span>
                </div>
                <div class="page-stats">
                    <span><i class="fas fa-eye"></i> ${page.views} ${getTranslatedText('views')}</span>
                    <span><i class="fas fa-calendar"></i> ${page.date}</span>
                </div>
                <div class="page-actions">
                    <button class="action-btn" onclick="editPage('${page.title}')">
                        <i class="fas fa-edit"></i> ${getTranslatedText('edit')}
                    </button>
                    <button class="action-btn" onclick="viewPage('${page.title}')">
                        <i class="fas fa-external-link-alt"></i> ${getTranslatedText('view')}
                    </button>
                </div>
            </div>
        `).join('');
    }
}

function loadPaymentsData() {
    const paymentsData = [
        { id: 'PAY-001', customer: 'أحمد محمد', amount: 1500, status: getTranslatedText('completed'), date: '2024-01-15' },
        { id: 'PAY-002', customer: 'فاطمة علي', amount: 2300, status: getTranslatedText('pending'), date: '2024-02-20' },
        { id: 'PAY-003', customer: 'محمد حسن', amount: 800, status: getTranslatedText('completed'), date: '2024-03-10' },
        { id: 'PAY-004', customer: 'سارة أحمد', amount: 3200, status: getTranslatedText('pending'), date: '2024-04-05' }
    ];
    
    const tbody = document.getElementById('paymentsTableBody');
    if (tbody) {
        tbody.innerHTML = paymentsData.map(payment => `
            <tr>
                <td>${payment.id}</td>
                <td>${payment.customer}</td>
                <td>$${payment.amount}</td>
                <td><span class="status-badge ${payment.status === getTranslatedText('completed') ? 'completed' : 'pending'}">${payment.status}</span></td>
                <td>${payment.date}</td>
                <td>
                    <button class="action-btn" onclick="viewPayment('${payment.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn" onclick="processPayment('${payment.id}')">
                        <i class="fas fa-check"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
}

function loadActivityData() {
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    
    const activities = [
        { type: 'user', message: currentLang === 'ar' ? 'تم إضافة مستخدم جديد' : 'New user added', user: currentLang === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed', time: currentLang === 'ar' ? 'منذ 5 دقائق' : '5 minutes ago' },
        { type: 'page', message: currentLang === 'ar' ? 'تم تحديث الصفحة الرئيسية' : 'Home page updated', user: currentLang === 'ar' ? 'فاطمة علي' : 'Fatima Ali', time: currentLang === 'ar' ? 'منذ 15 دقيقة' : '15 minutes ago' },
        { type: 'payment', message: currentLang === 'ar' ? 'تم استلام دفعة جديدة' : 'New payment received', user: currentLang === 'ar' ? 'محمد حسن' : 'Mohamed Hassan', time: currentLang === 'ar' ? 'منذ ساعة' : '1 hour ago' },
        { type: 'analytics', message: currentLang === 'ar' ? 'تم تحديث التحليلات' : 'Analytics updated', user: currentLang === 'ar' ? 'سارة أحمد' : 'Sara Ahmed', time: currentLang === 'ar' ? 'منذ ساعتين' : '2 hours ago' }
    ];
    
    const activityList = document.getElementById('activityList');
    if (activityList) {
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon ${activity.type}">
                    <i class="fas fa-${getActivityIcon(activity.type)}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.message}</p>
                    <span class="activity-meta">بواسطة ${activity.user} • ${activity.time}</span>
                </div>
            </div>
        `).join('');
    }
}

function getActivityIcon(type) {
    const icons = {
        'user': 'user-plus',
        'page': 'file-edit',
        'payment': 'credit-card',
        'analytics': 'chart-line'
    };
    return icons[type] || 'info-circle';
}

// Calendar Functions
function generateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getYear();
    
    // Update month display with translation support
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    let monthNames;
    
    if (currentLang === 'ar') {
        monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
                       'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    } else {
        monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                     'July', 'August', 'September', 'October', 'November', 'December'];
    }
    
    document.getElementById('currentMonth').textContent = `${monthNames[currentMonth]} ${currentYear + 1900}`;
    
    // Generate calendar days
    const daysInMonth = new Date(currentYear + 1900, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear + 1900, currentMonth, 1).getDay();
    
    let calendarHTML = `
        <div class="calendar-weekdays">
            <div>${getTranslatedText('sunday')}</div>
            <div>${getTranslatedText('monday')}</div>
            <div>${getTranslatedText('tuesday')}</div>
            <div>${getTranslatedText('wednesday')}</div>
            <div>${getTranslatedText('thursday')}</div>
            <div>${getTranslatedText('friday')}</div>
            <div>${getTranslatedText('saturday')}</div>
        </div>
        <div class="calendar-days">
    `;
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div class="calendar-day empty"></div>';
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = day === currentDate.getDate();
        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''}" onclick="selectDate(${day})">
                <span class="day-number">${day}</span>
                ${day === 15 ? '<div class="event-dot"></div>' : ''}
            </div>
        `;
    }
    
    calendarHTML += '</div>';
    calendarGrid.innerHTML = calendarHTML;
}

function previousMonth() {
    // Implementation for previous month
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    const message = currentLang === 'ar' ? 'الشهر السابق' : 'Previous Month';
    showNotification(message, 'info');
}

function nextMonth() {
    // Implementation for next month
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    const message = currentLang === 'ar' ? 'الشهر التالي' : 'Next Month';
    showNotification(message, 'info');
}

function selectDate(day) {
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    const message = currentLang === 'ar' ? `تم اختيار اليوم ${day}` : `Day ${day} selected`;
    showNotification(message, 'info');
}

// AI Chatbot Functions
function initializeChatbot() {
    const chatbot = document.getElementById('floatingChatbot');
    const dragHandle = document.getElementById('chatbotDragHandle');
    
    if (!chatbot || !dragHandle) return;
    
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;
    
    // Load saved position
    const savedPosition = localStorage.getItem('chatbotPosition');
    if (savedPosition) {
        const position = JSON.parse(savedPosition);
        xOffset = position.x;
        yOffset = position.y;
        setTranslate(xOffset, yOffset, chatbot);
    }
    
    // Check if chatbot was closed
    const isClosed = localStorage.getItem('chatbotClosed');
    if (isClosed === 'true') {
        chatbot.style.display = 'none';
    }
    
    function dragStart(e) {
        if (e.type === "touchstart") {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }
        
        if (e.target === dragHandle || dragHandle.contains(e.target)) {
            isDragging = true;
            chatbot.classList.add('dragging');
        }
    }
    
    function dragEnd(e) {
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
        chatbot.classList.remove('dragging');
        
        // Save position
        localStorage.setItem('chatbotPosition', JSON.stringify({
            x: xOffset,
            y: yOffset
        }));
    }
    
    function drag(e) {
        if (isDragging) {
            e.preventDefault();
            
            if (e.type === "touchmove") {
                currentX = e.touches[0].clientX - initialX;
                currentY = e.touches[0].clientY - initialY;
            } else {
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
            }
            
            xOffset = currentX;
            yOffset = currentY;
            
            setTranslate(currentX, currentY, chatbot);
        }
    }
    
    function setTranslate(xPos, yPos, el) {
        el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    }
    
    // Mouse events
    dragHandle.addEventListener("mousedown", dragStart);
    document.addEventListener("mousemove", drag);
    document.addEventListener("mouseup", dragEnd);
    
    // Touch events
    dragHandle.addEventListener("touchstart", dragStart, false);
    document.addEventListener("touchmove", drag, false);
    document.addEventListener("touchend", dragEnd, false);
}

function toggleChatbot() {
    const chatbotBody = document.getElementById('chatbotBody');
    const toggleIcon = document.getElementById('chatbotToggleIcon');
    
    if (chatbotBody.style.display === 'none') {
        chatbotBody.style.display = 'flex';
        toggleIcon.className = 'fas fa-chevron-up';
    } else {
        chatbotBody.style.display = 'none';
        toggleIcon.className = 'fas fa-chevron-down';
    }
}

function closeChatbot() {
    const chatbot = document.getElementById('floatingChatbot');
    if (chatbot) {
        chatbot.style.display = 'none';
        // Save closed state
        localStorage.setItem('chatbotClosed', 'true');
    }
}

function showChatbot() {
    const chatbot = document.getElementById('floatingChatbot');
    if (chatbot) {
        chatbot.style.display = 'block';
        // Remove closed state
        localStorage.removeItem('chatbotClosed');
    }
}

// Demo Button Functions
function showDemoButton() {
    const demoBtn = document.getElementById('floatingDemoBtn');
    if (demoBtn) {
        demoBtn.style.display = 'block';
        // Remove closed state
        localStorage.removeItem('demoBtnClosed');
    }
}

function closeDemoButton() {
    const demoBtn = document.getElementById('floatingDemoBtn');
    if (demoBtn) {
        demoBtn.style.display = 'none';
        // Save closed state
        localStorage.setItem('demoBtnClosed', 'true');
    }
}

function initializeDemoButton() {
    const demoBtn = document.getElementById('floatingDemoBtn');
    const dragHandle = document.getElementById('demoDragHandle');
    
    if (!demoBtn || !dragHandle) return;
    
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;
    
    // Load saved position
    const savedPosition = localStorage.getItem('demoBtnPosition');
    if (savedPosition) {
        const position = JSON.parse(savedPosition);
        xOffset = position.x;
        yOffset = position.y;
        setTranslate(xOffset, yOffset, demoBtn);
    }
    
    // Check if demo button was closed
    const isClosed = localStorage.getItem('demoBtnClosed');
    if (isClosed === 'true') {
        demoBtn.style.display = 'none';
    }
    
    function dragStart(e) {
        if (e.type === "touchstart") {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }
        
        if (e.target === dragHandle || dragHandle.contains(e.target)) {
            isDragging = true;
            demoBtn.classList.add('dragging');
        }
    }
    
    function dragEnd(e) {
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
        demoBtn.classList.remove('dragging');
        
        // Save position
        localStorage.setItem('demoBtnPosition', JSON.stringify({
            x: xOffset,
            y: yOffset
        }));
    }
    
    function drag(e) {
        if (isDragging) {
            e.preventDefault();
            
            if (e.type === "touchmove") {
                currentX = e.touches[0].clientX - initialX;
                currentY = e.touches[0].clientY - initialY;
            } else {
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
            }
            
            xOffset = currentX;
            yOffset = currentY;
            
            setTranslate(currentX, currentY, demoBtn);
        }
    }
    
    function setTranslate(xPos, yPos, el) {
        el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    }
    
    // Mouse events
    dragHandle.addEventListener("mousedown", dragStart);
    document.addEventListener("mousemove", drag);
    document.addEventListener("mouseup", dragEnd);
    
    // Touch events
    dragHandle.addEventListener("touchstart", dragStart, false);
    document.addEventListener("touchmove", drag, false);
    document.addEventListener("touchend", dragEnd, false);
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addMessage(message, 'user');
        input.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            addMessage(botResponse, 'bot');
        }, 1000);
    }
}

function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${text}</p>
        </div>
        <span class="message-time">${timeString}</span>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateBotResponse(message) {
    const responses = [
        'أفهم سؤالك، كيف يمكنني مساعدتك أكثر؟',
        'هذا سؤال ممتاز! دعني أبحث عن الإجابة لك.',
        'شكراً لسؤالك، سأقوم بمعالجة طلبك الآن.',
        'أحتاج إلى مزيد من المعلومات لمساعدتك بشكل أفضل.',
        'هذا شيء يمكنني مساعدتك به، ما رأيك في...'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function openWhatsApp() {
    const phoneNumber = '+966501234567';
    const message = 'مرحباً، أحتاج مساعدة في لوحة التحكم';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Modal Functions
function showAddUserModal() {
    showModal('addUserModal');
}

function showAddPageModal() {
    showNotification('سيتم إضافة هذه الميزة قريباً', 'info');
}

function showAddEventModal() {
    showNotification('سيتم إضافة هذه الميزة قريباً', 'info');
}

function showAddPaymentModal() {
    showNotification('سيتم إضافة هذه الميزة قريباً', 'info');
}

function showModal(modalId) {
    const modalOverlay = document.getElementById('modalOverlay');
    const modal = document.getElementById(modalId);
    
    if (modalOverlay && modal) {
        modalOverlay.classList.add('active');
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modalOverlay = document.getElementById('modalOverlay');
    const modal = document.getElementById(modalId);
    
    if (modalOverlay && modal) {
        modalOverlay.classList.remove('active');
        modal.style.display = 'none';
    }
}

function closeAllModals() {
    const modalOverlay = document.getElementById('modalOverlay');
    const modals = document.querySelectorAll('.modal');
    
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
    
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#22c55e',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'info': '#0ea5e9'
    };
    return colors[type] || '#0ea5e9';
}

// Event Listeners Setup
function setupEventListeners() {
    // Close modals when clicking outside
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal-overlay')) {
            closeAllModals();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key === 'k') {
            event.preventDefault();
            document.querySelector('.search-box input').focus();
        }
        
        if (event.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function(event) {
            const searchTerm = event.target.value.toLowerCase();
            // Implement search functionality
        });
    }
}

// Demo Data Loading
function loadDemoData() {
    // Load initial demo data
    updateDemoData();
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content button {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        margin-right: auto;
        opacity: 0.7;
        transition: opacity 0.3s ease;
    }
    
    .notification-content button:hover {
        opacity: 1;
    }
    
    .role-badge {
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 500;
    }
    
    .role-badge.مدير { background: #0ea5e9; color: white; }
    .role-badge.محرر { background: #22c55e; color: white; }
    .role-badge.مستخدم { background: #f59e0b; color: white; }
    
    .status-badge {
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 500;
    }
    
    .status-badge.active,
    .status-badge.published,
    .status-badge.completed { background: #22c55e; color: white; }
    
    .status-badge.inactive,
    .status-badge.draft,
    .status-badge.pending { background: #f59e0b; color: white; }
    
    .action-btn {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 4px;
        transition: all 0.3s ease;
    }
    
    .action-btn:hover {
        background: var(--bg-tertiary);
        color: var(--text-primary);
    }
    
    .action-btn.delete:hover {
        background: var(--danger-color);
        color: white;
    }
    
    .page-card {
        background: var(--bg-primary);
        padding: 1.5rem;
        border-radius: var(--border-radius);
        border: 1px solid var(--border-color);
        box-shadow: var(--shadow-sm);
    }
    
    .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
    }
    
    .page-stats {
        display: flex;
        gap: 1rem;
        margin-bottom: 1rem;
        color: var(--text-secondary);
        font-size: 0.875rem;
    }
    
    .page-actions {
        display: flex;
        gap: 0.5rem;
    }
    
    .activity-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: var(--bg-secondary);
        border-radius: var(--border-radius-sm);
    }
    
    .activity-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
    }
    
    .activity-icon.user { background: #0ea5e9; }
    .activity-icon.page { background: #22c55e; }
    .activity-icon.payment { background: #f59e0b; }
    .activity-icon.analytics { background: #8b5cf6; }
    
    .activity-meta {
        font-size: 0.875rem;
        color: var(--text-muted);
    }
    
    .calendar-weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 1px;
        background: var(--border-color);
        border-radius: var(--border-radius-sm);
        overflow: hidden;
    }
    
    .calendar-weekdays > div {
        background: var(--bg-primary);
        padding: 1rem;
        text-align: center;
        font-weight: 600;
        color: var(--text-primary);
    }
    
    .calendar-days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 1px;
        background: var(--border-color);
        border-radius: var(--border-radius-sm);
        overflow: hidden;
        margin-top: 1px;
    }
    
    .calendar-day {
        background: var(--bg-primary);
        padding: 1rem;
        text-align: center;
        cursor: pointer;
        position: relative;
        transition: background 0.3s ease;
    }
    
    .calendar-day:hover {
        background: var(--bg-tertiary);
    }
    
    .calendar-day.today {
        background: var(--primary-color);
        color: white;
    }
    
    .calendar-day.empty {
        background: var(--bg-secondary);
        cursor: default;
    }
    
    .event-dot {
        position: absolute;
        bottom: 4px;
        left: 50%;
        transform: translateX(-50%);
        width: 6px;
        height: 6px;
        background: var(--danger-color);
        border-radius: 50%;
    }
`;
document.head.appendChild(notificationStyles);

// Update language buttons
function updateLanguageButtons() {
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        const btnLang = btn.getAttribute('data-lang');
        if (btnLang === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Update breadcrumb when language changes
    if (currentSection) {
        updateBreadcrumb(currentSection);
    }
}

// Toggle user menu dropdown
function toggleUserMenu() {
    const dropdown = document.getElementById('profileDropdown');
    const notificationsDropdown = document.getElementById('notificationsDropdown');
    
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
    
    // Close notifications dropdown if open
    if (notificationsDropdown && notificationsDropdown.classList.contains('show')) {
        notificationsDropdown.classList.remove('show');
    }
}

// Toggle notifications dropdown
function toggleNotifications() {
    const dropdown = document.getElementById('notificationsDropdown');
    const profileDropdown = document.getElementById('profileDropdown');
    
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
    
    // Close profile dropdown if open
    if (profileDropdown && profileDropdown.classList.contains('show')) {
        profileDropdown.classList.remove('show');
    }
}

// Mark notification as read
function markAsRead(button) {
    const notificationItem = button.closest('.notification-item');
    if (notificationItem) {
        notificationItem.classList.remove('unread');
        updateNotificationCount();
    }
}

// Mark all notifications as read
function markAllAsRead() {
    const unreadNotifications = document.querySelectorAll('.notification-item.unread');
    unreadNotifications.forEach(item => {
        item.classList.remove('unread');
    });
    updateNotificationCount();
}

// Update notification count
function updateNotificationCount() {
    const unreadCount = document.querySelectorAll('.notification-item.unread').length;
    const badge = document.querySelector('.notification-btn .badge');
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Setup logout menu functionality
function setupLogoutMenu() {
    const profileMenu = document.querySelector('.profile-menu');
    const notificationBtn = document.querySelector('.notification-btn');
    
    if (!profileMenu || !notificationBtn) return;
    
    // Update user info in dropdown
    const dropdownUserInfo = document.querySelector('.dropdown-user-info h4');
    const dropdownUserRole = document.querySelector('.dropdown-user-info p');
    
    if (dropdownUserInfo && currentUser) {
        dropdownUserInfo.textContent = currentUser.name;
    }
    
    if (dropdownUserRole && currentUser) {
        dropdownUserRole.textContent = currentUser.role === 'admin' ? getTranslatedText('systemAdmin') : getTranslatedText('regularUser');
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        const profileDropdown = document.getElementById('profileDropdown');
        const notificationsDropdown = document.getElementById('notificationsDropdown');
        
        // Close profile dropdown
        if (profileDropdown && !profileMenu.contains(e.target) && !profileDropdown.contains(e.target)) {
            profileDropdown.classList.remove('show');
        }
        
        // Close notifications dropdown
        if (notificationsDropdown && !notificationBtn.contains(e.target) && !notificationsDropdown.contains(e.target)) {
            notificationsDropdown.classList.remove('show');
        }
    });
}

// Page Management Functions
function initializePages() {
    // Load pages data from localStorage
    const savedPages = localStorage.getItem('skylinePages');
    if (savedPages) {
        pagesList = JSON.parse(savedPages);
    }
    
    // Update pages display
    updatePagesDisplay();
    
    // Setup search functionality
    setupPageSearch();
    
    // Setup filter functionality
    setupPageFilter();
}

// Show add page modal
function showAddPageModal() {
    const modal = document.getElementById('addPageModal');
    if (modal) {
        modal.style.display = 'block';
        document.getElementById('modalOverlay').classList.add('active');
        
        // Auto-generate slug from title
        const titleInput = document.getElementById('pageTitle');
        const slugInput = document.getElementById('pageSlug');
        
        titleInput.addEventListener('input', function() {
            const slug = titleInput.value
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim();
            slugInput.value = slug;
        });
    }
}

// Add new page
function addNewPage(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const pageData = {
        id: Date.now(),
        title: formData.get('title'),
        slug: formData.get('slug'),
        content: formData.get('content'),
        status: formData.get('status'),
        template: formData.get('template'),
        description: formData.get('description'),
        keywords: formData.get('keywords'),
        views: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    // Add to pages list
    pagesList.push(pageData);
    
    // Save to localStorage
    localStorage.setItem('skylinePages', JSON.stringify(pagesList));
    
    // Update display
    updatePagesDisplay();
    
    // Close modal
    closeModal('addPageModal');
    
    // Reset form
    event.target.reset();
    
    // Show success notification
    showNotification('تم إضافة الصفحة بنجاح', 'success');
}

// Edit page
function editPage(pageId) {
    const page = pagesList.find(p => p.id === pageId);
    if (page) {
        showNotification('سيتم إضافة ميزة التعديل قريباً', 'info');
    }
}

// Delete page
function deletePage(pageId) {
    if (confirm('هل أنت متأكد من حذف هذه الصفحة؟')) {
        pagesList = pagesList.filter(p => p.id !== pageId);
        localStorage.setItem('skylinePages', JSON.stringify(pagesList));
        updatePagesDisplay();
        showNotification('تم حذف الصفحة بنجاح', 'success');
    }
}

// Preview page
function previewPage(pageId) {
    const page = pagesList.find(p => p.id === pageId);
    if (page) {
        showNotification('سيتم إضافة ميزة المعاينة قريباً', 'info');
    }
}

// Update pages display
function updatePagesDisplay() {
    const pagesGrid = document.getElementById('pagesGrid');
    if (!pagesGrid) return;
    
    // Clear existing content
    pagesGrid.innerHTML = '';
    
    // Add sample pages if no pages exist
    if (pagesList.length === 0) {
        const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
        
        pagesList = [
            {
                id: 1,
                title: currentLang === 'ar' ? 'الصفحة الرئيسية' : 'Home Page',
                slug: 'home',
                content: currentLang === 'ar' ? 'الصفحة الرئيسية للموقع مع معلومات الشركة والخدمات المقدمة...' : 'Home page of the website with company information and services offered...',
                status: 'published',
                template: 'default',
                description: currentLang === 'ar' ? 'الصفحة الرئيسية' : 'Home Page',
                keywords: currentLang === 'ar' ? 'الرئيسية, الصفحة الرئيسية' : 'home, main page',
                views: 1234,
                createdAt: '2024-01-15T00:00:00.000Z',
                updatedAt: '2024-01-15T00:00:00.000Z'
            },
            {
                id: 2,
                title: currentLang === 'ar' ? 'من نحن' : 'About Us',
                slug: 'about',
                content: currentLang === 'ar' ? 'صفحة تحتوي على معلومات عن الشركة وتاريخها وإنجازاتها...' : 'Page containing information about the company, its history and achievements...',
                status: 'published',
                template: 'default',
                description: currentLang === 'ar' ? 'صفحة من نحن' : 'About Us Page',
                keywords: currentLang === 'ar' ? 'من نحن, الشركة, التاريخ' : 'about us, company, history',
                views: 856,
                createdAt: '2024-01-10T00:00:00.000Z',
                updatedAt: '2024-01-10T00:00:00.000Z'
            },
            {
                id: 3,
                title: currentLang === 'ar' ? 'الخدمات' : 'Services',
                slug: 'services',
                content: currentLang === 'ar' ? 'صفحة تحتوي على قائمة الخدمات المقدمة من الشركة...' : 'Page containing a list of services offered by the company...',
                status: 'draft',
                template: 'default',
                description: currentLang === 'ar' ? 'صفحة الخدمات' : 'Services Page',
                keywords: currentLang === 'ar' ? 'الخدمات, قائمة الخدمات' : 'services, service list',
                views: 0,
                createdAt: '2024-01-20T00:00:00.000Z',
                updatedAt: '2024-01-20T00:00:00.000Z'
            }
        ];
        localStorage.setItem('skylinePages', JSON.stringify(pagesList));
    }
    
    // Render pages
    pagesList.forEach(page => {
        const pageCard = createPageCard(page);
        pagesGrid.appendChild(pageCard);
    });
    
    // Update language for page cards
    if (window.translations && typeof window.translations.updatePageLanguage === 'function') {
        // Trigger a mini language update for page cards
        const pageCards = document.querySelectorAll('.page-card');
        pageCards.forEach(card => {
            // Update status text
            const statusElement = card.querySelector('.page-status');
            if (statusElement) {
                const status = statusElement.getAttribute('data-translate');
                if (status) {
                    statusElement.textContent = window.translations.t(status);
                }
            }
            
            // Update views text
            const viewsElement = card.querySelector('.page-views span[data-translate="views"]');
            if (viewsElement) {
                viewsElement.textContent = window.translations.t('views');
            }
            
            // Update page titles and content
            const titleElement = card.querySelector('.page-header h3');
            const contentElement = card.querySelector('.page-content p');
            const currentLang = window.translations.currentLanguage();
            
            if (titleElement) {
                const title = titleElement.textContent;
                if (title === 'الصفحة الرئيسية' || title === 'Home Page') {
                    titleElement.textContent = currentLang === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
                } else if (title === 'من نحن' || title === 'About Us') {
                    titleElement.textContent = currentLang === 'ar' ? 'من نحن' : 'About Us';
                } else if (title === 'الخدمات' || title === 'Services') {
                    titleElement.textContent = currentLang === 'ar' ? 'الخدمات' : 'Services';
                }
            }
            
            if (contentElement) {
                const content = contentElement.textContent;
                if (content.includes('الصفحة الرئيسية للموقع') || content.includes('Home page of the website')) {
                    contentElement.textContent = currentLang === 'ar' ? 
                        'الصفحة الرئيسية للموقع مع معلومات الشركة والخدمات المقدمة...' : 
                        'Home page of the website with company information and services offered...';
                } else if (content.includes('صفحة تحتوي على معلومات عن الشركة') || content.includes('Page containing information about the company')) {
                    contentElement.textContent = currentLang === 'ar' ? 
                        'صفحة تحتوي على معلومات عن الشركة وتاريخها وإنجازاتها...' : 
                        'Page containing information about the company, its history and achievements...';
                } else if (content.includes('صفحة تحتوي على قائمة الخدمات') || content.includes('Page containing a list of services')) {
                    contentElement.textContent = currentLang === 'ar' ? 
                        'صفحة تحتوي على قائمة الخدمات المقدمة من الشركة...' : 
                        'Page containing a list of services offered by the company...';
                }
            }
        });
    }
}

// Create page card element
function createPageCard(page) {
    const card = document.createElement('div');
    card.className = 'page-card';
    
    const statusText = getStatusText(page.status);
    const statusClass = page.status;
    const currentLang = window.translations ? window.translations.currentLanguage() : 'ar';
    
    // Get button titles based on language
    const previewTitle = currentLang === 'ar' ? 'معاينة' : 'Preview';
    const editTitle = currentLang === 'ar' ? 'تعديل' : 'Edit';
    const deleteTitle = currentLang === 'ar' ? 'حذف' : 'Delete';
    
    card.innerHTML = `
        <div class="page-header">
            <h3>${page.title}</h3>
            <span class="page-status ${statusClass}" data-translate="${page.status}">${statusText}</span>
        </div>
        <div class="page-content">
            <p>${page.content}</p>
        </div>
        <div class="page-meta">
            <span class="page-views"><i class="fas fa-eye"></i> ${page.views} <span data-translate="views">${currentLang === 'ar' ? 'مشاهدات' : 'Views'}</span></span>
            <span class="page-date">${formatDate(page.createdAt)}</span>
        </div>
        <div class="page-actions">
            <button class="btn-icon" title="${previewTitle}" onclick="previewPage(${page.id})">
                <i class="fas fa-eye"></i>
            </button>
            <button class="btn-icon" title="${editTitle}" onclick="editPage(${page.id})">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn-icon" title="${deleteTitle}" onclick="deletePage(${page.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    return card;
}

// Setup page search
function setupPageSearch() {
    const searchInput = document.getElementById('pageSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterPages(searchTerm, null);
        });
    }
}

// Setup page filter
function setupPageFilter() {
    const filterSelect = document.getElementById('pageStatusFilter');
    if (filterSelect) {
        filterSelect.addEventListener('change', function() {
            const statusFilter = this.value;
            const searchTerm = document.getElementById('pageSearch')?.value.toLowerCase() || '';
            filterPages(searchTerm, statusFilter);
        });
    }
}

// Filter pages
function filterPages(searchTerm, statusFilter) {
    const pagesGrid = document.getElementById('pagesGrid');
    if (!pagesGrid) return;
    
    let filteredPages = pagesList;
    
    // Apply search filter
    if (searchTerm) {
        filteredPages = filteredPages.filter(page => 
            page.title.toLowerCase().includes(searchTerm) ||
            page.content.toLowerCase().includes(searchTerm) ||
            page.slug.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply status filter
    if (statusFilter) {
        filteredPages = filteredPages.filter(page => page.status === statusFilter);
    }
    
    // Update display
    pagesGrid.innerHTML = '';
    filteredPages.forEach(page => {
        const pageCard = createPageCard(page);
        pagesGrid.appendChild(pageCard);
    });
    
    // Update language for filtered page cards
    if (window.translations && typeof window.translations.updatePageLanguage === 'function') {
        const pageCards = document.querySelectorAll('.page-card');
        pageCards.forEach(card => {
            // Update status text
            const statusElement = card.querySelector('.page-status');
            if (statusElement) {
                const status = statusElement.getAttribute('data-translate');
                if (status) {
                    statusElement.textContent = window.translations.t(status);
                }
            }
            
            // Update views text
            const viewsElement = card.querySelector('.page-views span[data-translate="views"]');
            if (viewsElement) {
                viewsElement.textContent = window.translations.t('views');
            }
            
            // Update page titles and content
            const titleElement = card.querySelector('.page-header h3');
            const contentElement = card.querySelector('.page-content p');
            const currentLang = window.translations.currentLanguage();
            
            if (titleElement) {
                const title = titleElement.textContent;
                if (title === 'الصفحة الرئيسية' || title === 'Home Page') {
                    titleElement.textContent = currentLang === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
                } else if (title === 'من نحن' || title === 'About Us') {
                    titleElement.textContent = currentLang === 'ar' ? 'من نحن' : 'About Us';
                } else if (title === 'الخدمات' || title === 'Services') {
                    titleElement.textContent = currentLang === 'ar' ? 'الخدمات' : 'Services';
                }
            }
            
            if (contentElement) {
                const content = contentElement.textContent;
                if (content.includes('الصفحة الرئيسية للموقع') || content.includes('Home page of the website')) {
                    contentElement.textContent = currentLang === 'ar' ? 
                        'الصفحة الرئيسية للموقع مع معلومات الشركة والخدمات المقدمة...' : 
                        'Home page of the website with company information and services offered...';
                } else if (content.includes('صفحة تحتوي على معلومات عن الشركة') || content.includes('Page containing information about the company')) {
                    contentElement.textContent = currentLang === 'ar' ? 
                        'صفحة تحتوي على معلومات عن الشركة وتاريخها وإنجازاتها...' : 
                        'Page containing information about the company, its history and achievements...';
                } else if (content.includes('صفحة تحتوي على قائمة الخدمات') || content.includes('Page containing a list of services')) {
                    contentElement.textContent = currentLang === 'ar' ? 
                        'صفحة تحتوي على قائمة الخدمات المقدمة من الشركة...' : 
                        'Page containing a list of services offered by the company...';
                }
            }
        });
    }
}

// Helper functions
function getStatusText(status) {
    const statusMap = {
        'published': 'منشور',
        'draft': 'مسودة',
        'private': 'خاص'
    };
    return statusMap[status] || status;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA');
}

// Initialize pages list
let pagesList = [];



