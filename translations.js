// Translations for Login System
const translations = {
    ar: {
        // Page Titles
        pageTitle: "لوحة تحكم SkylineWeb",
        loginPageTitle: "تسجيل الدخول - SkylineWeb CMS",
        
        // Login Page
        loginTitle: "تسجيل الدخول",
        loginSubtitle: "مرحباً بك في لوحة تحكم SkylineWeb",
        username: "اسم المستخدم",
        password: "كلمة المرور",
        rememberMe: "تذكرني",
        loginButton: "تسجيل الدخول",
        loginSuccess: "تم تسجيل الدخول بنجاح!",
        
        // Demo Credentials
        demoCredentials: "بيانات تجريبية",
        adminCredentials: "مدير: admin / admin123",
        userCredentials: "مستخدم: user / user123",
        
        // Error Messages
        fillAllFields: "يرجى ملء جميع الحقول المطلوبة",
        invalidCredentials: "اسم المستخدم أو كلمة المرور غير صحيحة",
        
        // Dashboard Navigation
        dashboard: "الرئيسية",
        users: "المستخدمين",
        pages: "الصفحات",
        analytics: "التحليلات",
        calendar: "التقويم",
        payments: "المدفوعات",
        settings: "الإعدادات",
        
        // Dashboard Content
        dashboardTitle: "لوحة التحكم",
        dashboardSubtitle: "مرحباً بك في لوحة تحكم SkylineWeb",
        demoMode: "وضع العرض التجريبي",
        totalUsers: "إجمالي المستخدمين",
        monthlyRevenue: "الإيرادات الشهرية",
        pageViews: "مشاهدات الصفحات",
        growthRate: "معدل النمو",
        monthlyRevenueChart: "الإيرادات الشهرية",
        userDistribution: "توزيع المستخدمين",
        recentActivities: "النشاطات الحديثة",
        viewAll: "عرض الكل",
        
        // Users Section
        userManagement: "إدارة المستخدمين",
        addUser: "إضافة مستخدم",
        searchUsers: "البحث في المستخدمين...",
        allRoles: "جميع الأدوار",
        manager: "مدير",
        editor: "محرر",
        user: "مستخدم",
        filter: "تصفية",
        userTable: {
            user: "المستخدم",
            email: "البريد الإلكتروني",
            role: "الدور",
            status: "الحالة",
            registrationDate: "تاريخ التسجيل",
            actions: "الإجراءات"
        },
        
        // Pages Section
        pageManagement: "إدارة الصفحات",
        addPage: "إضافة صفحة",
        pageTitle: "عنوان الصفحة",
        pageContent: "محتوى الصفحة",
        pageSlug: "رابط الصفحة",
        pageStatus: "حالة الصفحة",
        pageTemplate: "قالب الصفحة",
        pageMeta: "البيانات الوصفية",
        pageKeywords: "الكلمات المفتاحية",
        pageDescription: "وصف الصفحة",
        published: "منشور",
        draft: "مسودة",
        private: "خاص",
        views: "مشاهدات",
        edit: "تعديل",
        view: "عرض",
        delete: "حذف",
        preview: "معاينة",
        publish: "نشر",
        unpublish: "إلغاء النشر",
        duplicate: "نسخ",
        pageSettings: "إعدادات الصفحة",
        seoSettings: "إعدادات SEO",
        pagePermissions: "صلاحيات الصفحة",
        pageAuthor: "كاتب الصفحة",
        pageCategory: "فئة الصفحة",
        pageTags: "وسوم الصفحة",
        pageComments: "التعليقات",
        pageFeatured: "صفحة مميزة",
        pageSticky: "صفحة ثابتة",
        pagePassword: "كلمة مرور الصفحة",
        pageExpiry: "تاريخ انتهاء الصفحة",
        pageOrder: "ترتيب الصفحة",
        pageParent: "الصفحة الأم",
        pageChildren: "الصفحات الفرعية",
        pageTemplate: "قالب الصفحة",
        pageLayout: "تخطيط الصفحة",
        pageSidebar: "الشريط الجانبي",
        pageHeader: "رأس الصفحة",
        pageFooter: "تذييل الصفحة",
        pageCustomCSS: "CSS مخصص",
        pageCustomJS: "JavaScript مخصص",
        default: "افتراضي",
        fullWidth: "عرض كامل",
        sidebar: "شريط جانبي",
        allStatuses: "جميع الحالات",
        
        // Analytics Section
        analyticsTitle: "التحليلات",
        to: "إلى",
        apply: "تطبيق",
        siteVisits: "زيارات الموقع",
        visitSources: "مصادر الزيارات",
        totalVisits: "إجمالي الزيارات",
        uniqueVisitors: "الزوار الفريدون",
        avgSession: "متوسط الجلسة",
        bounceRate: "معدل الارتداد",
        
        // Calendar Section
        calendarTitle: "التقويم",
        addEvent: "إضافة حدث",
        previousMonth: "الشهر السابق",
        nextMonth: "الشهر التالي",
        sunday: "الأحد",
        monday: "الاثنين",
        tuesday: "الثلاثاء",
        wednesday: "الأربعاء",
        thursday: "الخميس",
        friday: "الجمعة",
        saturday: "السبت",
        
        // Payments Section
        paymentsTitle: "المدفوعات",
        addPayment: "إضافة دفعة",
        totalPayments: "إجمالي المدفوعات",
        pendingPayments: "المدفوعات المعلقة",
        completedPayments: "المدفوعات المكتملة",
        paymentTable: {
            transactionId: "رقم العملية",
            customer: "العميل",
            amount: "المبلغ",
            status: "الحالة",
            date: "التاريخ",
            actions: "الإجراءات"
        },
        completed: "مكتمل",
        pending: "معلق",
        
        // Settings Section
        settingsTitle: "الإعدادات",
        siteSettings: "إعدادات الموقع",
        userSettings: "إعدادات المستخدم",
        themeSettings: "إعدادات الثيم",
        siteName: "اسم الموقع",
        siteDescription: "وصف الموقع",
        name: "الاسم",
        email: "البريد الإلكتروني",
        saveChanges: "حفظ التغييرات",
        darkMode: "الوضع الداكن",
        resetToSystem: "إعادة تعيين إلى ثيم النظام",
        themeInfo: "سيتم تطبيق ثيم النظام تلقائياً عند تغيير إعدادات الجهاز",
        
        // AI Chatbot
        smartAssistant: "المساعد الذكي",
        connectedNow: "متصل الآن",
        typeMessage: "اكتب رسالتك...",
        
        // User Menu
        logout: "تسجيل الخروج",
        profile: "الملف الشخصي",
        systemAdmin: "مدير النظام",
        regularUser: "مستخدم",
        
        // Notifications
        notifications: "الإشعارات",
        markAllRead: "تحديد الكل كمقروء",
        viewAllNotifications: "عرض جميع الإشعارات",
        
        // Permission Messages
        noPermission: "ليس لديك صلاحية للوصول إلى هذا القسم",
        
        // Language Switcher
        language: "اللغة",
        arabic: "العربية",
        english: "English",
        
        // Common
        search: "البحث...",
        cancel: "إلغاء",
        close: "إغلاق",
        save: "حفظ",
        delete: "حذف",
        edit: "تعديل",
        view: "عرض",
        add: "إضافة",
        filter: "تصفية",
        apply: "تطبيق",
        loading: "جاري التحميل...",
        error: "خطأ",
        success: "نجح",
        warning: "تحذير",
        info: "معلومات",
        testMessage: "رسالة اختبار"
    },
    en: {
        // Page Titles
        pageTitle: "SkylineWeb Dashboard",
        loginPageTitle: "Login - SkylineWeb CMS",
        
        // Login Page
        loginTitle: "Login",
        loginSubtitle: "Welcome to SkylineWeb Dashboard",
        username: "Username",
        password: "Password",
        rememberMe: "Remember me",
        loginButton: "Login",
        loginSuccess: "Login successful!",
        
        // Demo Credentials
        demoCredentials: "Demo Credentials",
        adminCredentials: "Admin: admin / admin123",
        userCredentials: "User: user / user123",
        
        // Error Messages
        fillAllFields: "Please fill in all required fields",
        invalidCredentials: "Invalid username or password",
        
        // Dashboard Navigation
        dashboard: "Dashboard",
        users: "Users",
        pages: "Pages",
        analytics: "Analytics",
        calendar: "Calendar",
        payments: "Payments",
        settings: "Settings",
        
        // Dashboard Content
        dashboardTitle: "Dashboard",
        dashboardSubtitle: "Welcome to SkylineWeb Dashboard",
        demoMode: "Demo Mode",
        totalUsers: "Total Users",
        monthlyRevenue: "Monthly Revenue",
        pageViews: "Page Views",
        growthRate: "Growth Rate",
        monthlyRevenueChart: "Monthly Revenue",
        userDistribution: "User Distribution",
        recentActivities: "Recent Activities",
        viewAll: "View All",
        
        // Users Section
        userManagement: "User Management",
        addUser: "Add User",
        searchUsers: "Search users...",
        allRoles: "All Roles",
        manager: "Manager",
        editor: "Editor",
        user: "User",
        filter: "Filter",
        userTable: {
            user: "User",
            email: "Email",
            role: "Role",
            status: "Status",
            registrationDate: "Registration Date",
            actions: "Actions"
        },
        
        // Pages Section
        pageManagement: "Page Management",
        addPage: "Add Page",
        pageTitle: "Page Title",
        pageContent: "Page Content",
        pageSlug: "Page Slug",
        pageStatus: "Page Status",
        pageTemplate: "Page Template",
        pageMeta: "Meta Data",
        pageKeywords: "Keywords",
        pageDescription: "Page Description",
        published: "Published",
        draft: "Draft",
        private: "Private",
        views: "Views",
        edit: "Edit",
        view: "View",
        delete: "Delete",
        preview: "Preview",
        publish: "Publish",
        unpublish: "Unpublish",
        duplicate: "Duplicate",
        pageSettings: "Page Settings",
        seoSettings: "SEO Settings",
        pagePermissions: "Page Permissions",
        pageAuthor: "Page Author",
        pageCategory: "Page Category",
        pageTags: "Page Tags",
        pageComments: "Comments",
        pageFeatured: "Featured Page",
        pageSticky: "Sticky Page",
        pagePassword: "Page Password",
        pageExpiry: "Page Expiry",
        pageOrder: "Page Order",
        pageParent: "Parent Page",
        pageChildren: "Child Pages",
        pageTemplate: "Page Template",
        pageLayout: "Page Layout",
        pageSidebar: "Sidebar",
        pageHeader: "Page Header",
        pageFooter: "Page Footer",
        pageCustomCSS: "Custom CSS",
        pageCustomJS: "Custom JavaScript",
        default: "Default",
        fullWidth: "Full Width",
        sidebar: "Sidebar",
        allStatuses: "All Statuses",
        
        // Analytics Section
        analyticsTitle: "Analytics",
        to: "to",
        apply: "Apply",
        siteVisits: "Site Visits",
        visitSources: "Visit Sources",
        totalVisits: "Total Visits",
        uniqueVisitors: "Unique Visitors",
        avgSession: "Avg. Session",
        bounceRate: "Bounce Rate",
        
        // Calendar Section
        calendarTitle: "Calendar",
        addEvent: "Add Event",
        previousMonth: "Previous Month",
        nextMonth: "Next Month",
        sunday: "Sunday",
        monday: "Monday",
        tuesday: "Tuesday",
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
        
        // Payments Section
        paymentsTitle: "Payments",
        addPayment: "Add Payment",
        totalPayments: "Total Payments",
        pendingPayments: "Pending Payments",
        completedPayments: "Completed Payments",
        paymentTable: {
            transactionId: "Transaction ID",
            customer: "Customer",
            amount: "Amount",
            status: "Status",
            date: "Date",
            actions: "Actions"
        },
        completed: "Completed",
        pending: "Pending",
        
        // Settings Section
        settingsTitle: "Settings",
        siteSettings: "Site Settings",
        userSettings: "User Settings",
        themeSettings: "Theme Settings",
        siteName: "Site Name",
        siteDescription: "Site Description",
        name: "Name",
        email: "Email",
        saveChanges: "Save Changes",
        darkMode: "Dark Mode",
        resetToSystem: "Reset to System Theme",
        themeInfo: "System theme will be applied automatically when device settings change",
        
        // AI Chatbot
        smartAssistant: "Smart Assistant",
        connectedNow: "Connected Now",
        typeMessage: "Type your message...",
        
        // User Menu
        logout: "Logout",
        profile: "Profile",
        systemAdmin: "System Admin",
        
        // Notifications
        notifications: "Notifications",
        markAllRead: "Mark all as read",
        viewAllNotifications: "View all notifications",
        regularUser: "User",
        
        // Permission Messages
        noPermission: "You don't have permission to access this section",
        
        // Language Switcher
        language: "Language",
        arabic: "العربية",
        english: "English",
        
        // Common
        search: "Search...",
        cancel: "Cancel",
        close: "Close",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
        view: "View",
        add: "Add",
        filter: "Filter",
        apply: "Apply",
        loading: "Loading...",
        error: "Error",
        success: "Success",
        warning: "Warning",
        info: "Info",
        testMessage: "Test Message"
    }
};

// Language management
let currentLanguage = localStorage.getItem('skylineLanguage') || 'ar';

// Function to get translation
function t(key) {
    return translations[currentLanguage][key] || key;
}

// Function to change language
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('skylineLanguage', lang);
    updatePageLanguage();
}

// Function to update page language
function updatePageLanguage() {
    const html = document.documentElement;
    html.setAttribute('lang', currentLanguage);
    html.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
    
    // Update document title based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    if (currentPage === 'login.html') {
        document.title = t('loginPageTitle');
    } else {
        document.title = t('pageTitle');
    }
    
    // Update all elements with data-translate attribute
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = t(key);
        if (translation && translation !== key) {
            element.textContent = translation;
        }
    });
    
    // Update table headers specifically
    const tableHeaders = document.querySelectorAll('th[data-translate]');
    tableHeaders.forEach(header => {
        const key = header.getAttribute('data-translate');
        const translation = t(key);
        if (translation && translation !== key) {
            header.textContent = translation;
        }
    });
    
    // Update placeholders
    const placeholders = document.querySelectorAll('[data-placeholder]');
    placeholders.forEach(element => {
        const key = element.getAttribute('data-placeholder');
        const translation = t(key);
        if (translation && translation !== key) {
            element.placeholder = translation;
        }
    });
    
    // Update titles
    const titles = document.querySelectorAll('[data-title]');
    titles.forEach(element => {
        const key = element.getAttribute('data-title');
        const translation = t(key);
        if (translation && translation !== key) {
            element.title = translation;
        }
    });
    
    // Update language buttons if they exist
    if (typeof updateLanguageButtons === 'function') {
        updateLanguageButtons();
    }
    
    // Update page cards content based on language
    updatePageCardsLanguage();
    
    // Update dynamic content
    updateDynamicContent();
}

// Update page cards language
function updatePageCardsLanguage() {
    const pageCards = document.querySelectorAll('.page-card');
    pageCards.forEach(card => {
        // Update status text
        const statusElement = card.querySelector('.page-status');
        if (statusElement) {
            const status = statusElement.getAttribute('data-translate');
            if (status) {
                statusElement.textContent = t(status);
            }
        }
        
        // Update views text
        const viewsElement = card.querySelector('.page-views span[data-translate="views"]');
        if (viewsElement) {
            viewsElement.textContent = t('views');
        }
        
        // Update button titles
        const buttons = card.querySelectorAll('.btn-icon');
        buttons.forEach(button => {
            const title = button.getAttribute('title');
            if (title === 'معاينة') {
                button.title = currentLanguage === 'ar' ? 'معاينة' : 'Preview';
            } else if (title === 'تعديل') {
                button.title = currentLanguage === 'ar' ? 'تعديل' : 'Edit';
            } else if (title === 'حذف') {
                button.title = currentLanguage === 'ar' ? 'حذف' : 'Delete';
            }
        });
    });
}

// Update dynamic content
function updateDynamicContent() {
    // Update calendar month display
    const currentMonthElement = document.getElementById('currentMonth');
    if (currentMonthElement) {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getYear();
        
        let monthNames;
        if (currentLanguage === 'ar') {
            monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
                         'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
        } else {
            monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                         'July', 'August', 'September', 'October', 'November', 'December'];
        }
        
        currentMonthElement.textContent = `${monthNames[currentMonth]} ${currentYear + 1900}`;
    }
    
    // Update calendar navigation button titles
    const prevButton = document.querySelector('[data-title="previousMonth"]');
    const nextButton = document.querySelector('[data-title="nextMonth"]');
    
    if (prevButton) {
        prevButton.title = currentLanguage === 'ar' ? 'الشهر السابق' : 'Previous Month';
    }
    if (nextButton) {
        nextButton.title = currentLanguage === 'ar' ? 'الشهر التالي' : 'Next Month';
    }
    
    // Reload users data with new language
    if (typeof loadUsersData === 'function') {
        loadUsersData();
    }
    
    // Reload activity data with new language
    if (typeof loadActivityData === 'function') {
        loadActivityData();
    }
    
    // Update page cards content
    updatePageCardsContent();
    
    // Update users table content
    updateUsersTableContent();
    
    // Update table headers
    updateTableHeaders();
}

// Update page cards content
function updatePageCardsContent() {
    const pageCards = document.querySelectorAll('.page-card');
    pageCards.forEach(card => {
        // Update page title
        const titleElement = card.querySelector('.page-header h3');
        if (titleElement) {
            const title = titleElement.textContent;
            if (title === 'الصفحة الرئيسية') {
                titleElement.textContent = currentLanguage === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
            } else if (title === 'من نحن') {
                titleElement.textContent = currentLanguage === 'ar' ? 'من نحن' : 'About Us';
            } else if (title === 'الخدمات') {
                titleElement.textContent = currentLanguage === 'ar' ? 'الخدمات' : 'Services';
            } else if (title === 'Home Page') {
                titleElement.textContent = currentLanguage === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
            } else if (title === 'About Us') {
                titleElement.textContent = currentLanguage === 'ar' ? 'من نحن' : 'About Us';
            } else if (title === 'Services') {
                titleElement.textContent = currentLanguage === 'ar' ? 'الخدمات' : 'Services';
            }
        }
        
        // Update page content
        const contentElement = card.querySelector('.page-content p');
        if (contentElement) {
            const content = contentElement.textContent;
            if (content.includes('الصفحة الرئيسية للموقع مع معلومات الشركة والخدمات المقدمة')) {
                contentElement.textContent = currentLanguage === 'ar' ? 
                    'الصفحة الرئيسية للموقع مع معلومات الشركة والخدمات المقدمة...' : 
                    'Home page of the website with company information and services offered...';
            } else if (content.includes('صفحة تحتوي على معلومات عن الشركة وتاريخها وإنجازاتها')) {
                contentElement.textContent = currentLanguage === 'ar' ? 
                    'صفحة تحتوي على معلومات عن الشركة وتاريخها وإنجازاتها...' : 
                    'Page containing information about the company, its history and achievements...';
            } else if (content.includes('صفحة تحتوي على قائمة الخدمات المقدمة من الشركة')) {
                contentElement.textContent = currentLanguage === 'ar' ? 
                    'صفحة تحتوي على قائمة الخدمات المقدمة من الشركة...' : 
                    'Page containing a list of services offered by the company...';
            } else if (content.includes('Home page of the website with company information')) {
                contentElement.textContent = currentLanguage === 'ar' ? 
                    'الصفحة الرئيسية للموقع مع معلومات الشركة والخدمات المقدمة...' : 
                    'Home page of the website with company information and services offered...';
            } else if (content.includes('Page containing information about the company')) {
                contentElement.textContent = currentLanguage === 'ar' ? 
                    'صفحة تحتوي على معلومات عن الشركة وتاريخها وإنجازاتها...' : 
                    'Page containing information about the company, its history and achievements...';
            } else if (content.includes('Page containing a list of services offered')) {
                contentElement.textContent = currentLanguage === 'ar' ? 
                    'صفحة تحتوي على قائمة الخدمات المقدمة من الشركة...' : 
                    'Page containing a list of services offered by the company...';
            }
        }
    });
}

// Update users table content
function updateUsersTableContent() {
    const usersTableBody = document.getElementById('usersTableBody');
    if (usersTableBody) {
        const rows = usersTableBody.querySelectorAll('tr');
        rows.forEach(row => {
            // Update user names
            const nameCell = row.querySelector('td:first-child');
            if (nameCell) {
                const name = nameCell.textContent;
                if (name === 'Ahmed Mohamed') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed';
                } else if (name === 'Fatima Ali') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'فاطمة علي' : 'Fatima Ali';
                } else if (name === 'Mohamed Hassan') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'محمد حسن' : 'Mohamed Hassan';
                } else if (name === 'Sara Ahmed') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'سارة أحمد' : 'Sara Ahmed';
                } else if (name === 'أحمد محمد') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed';
                } else if (name === 'فاطمة علي') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'فاطمة علي' : 'Fatima Ali';
                } else if (name === 'محمد حسن') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'محمد حسن' : 'Mohamed Hassan';
                } else if (name === 'سارة أحمد') {
                    nameCell.textContent = currentLanguage === 'ar' ? 'سارة أحمد' : 'Sara Ahmed';
                }
            }
            
            // Update role badges
            const roleCell = row.querySelector('td:nth-child(3)');
            if (roleCell) {
                const roleBadge = roleCell.querySelector('.role-badge');
                if (roleBadge) {
                    const role = roleBadge.textContent;
                    if (role === 'Manager') {
                        roleBadge.textContent = currentLanguage === 'ar' ? 'مدير' : 'Manager';
                    } else if (role === 'Editor') {
                        roleBadge.textContent = currentLanguage === 'ar' ? 'محرر' : 'Editor';
                    } else if (role === 'User') {
                        roleBadge.textContent = currentLanguage === 'ar' ? 'مستخدم' : 'User';
                    } else if (role === 'مدير') {
                        roleBadge.textContent = currentLanguage === 'ar' ? 'مدير' : 'Manager';
                    } else if (role === 'محرر') {
                        roleBadge.textContent = currentLanguage === 'ar' ? 'محرر' : 'Editor';
                    } else if (role === 'مستخدم') {
                        roleBadge.textContent = currentLanguage === 'ar' ? 'مستخدم' : 'User';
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
                        statusBadge.textContent = currentLanguage === 'ar' ? 'نشط' : 'Active';
                    } else if (status === 'Inactive') {
                        statusBadge.textContent = currentLanguage === 'ar' ? 'غير نشط' : 'Inactive';
                    } else if (status === 'نشط') {
                        statusBadge.textContent = currentLanguage === 'ar' ? 'نشط' : 'Active';
                    } else if (status === 'غير نشط') {
                        statusBadge.textContent = currentLanguage === 'ar' ? 'غير نشط' : 'Inactive';
                    }
                }
            }
        });
    }
}

// Update table headers
function updateTableHeaders() {
    // Update users table headers
    const userTableHeaders = document.querySelectorAll('#users-section th[data-translate]');
    userTableHeaders.forEach(header => {
        const key = header.getAttribute('data-translate');
        if (key) {
            header.textContent = t(key);
        }
    });
    
    // Update payments table headers
    const paymentsTableHeaders = document.querySelectorAll('#payments-section th[data-translate]');
    paymentsTableHeaders.forEach(header => {
        const key = header.getAttribute('data-translate');
        if (key) {
            header.textContent = t(key);
        }
    });
}

// Export for use in other files
window.translations = {
    t,
    changeLanguage,
    updatePageLanguage,
    currentLanguage: () => currentLanguage
};
