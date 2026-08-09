(function () {
  "use strict";

  const USERS_KEY = "task-manager-users";
  const SESSION_KEY = "task-manager-session";
  const PREF_KEY = "task-manager-preferences";
  const priorityRank = { high: 3, medium: 2, low: 1 };

  const I18N = {
    en: {
      appTitle: "Task Manager",
      tagline: "Organize your day, one task at a time",
      logout: "Log out",
      settings: "Settings",
      addNewTask: "Add New Task",
      taskTitlePlaceholder: "What needs to be done?",
      addTask: "Add Task",
      status: "Status",
      notStarted: "Not started",
      inProgress: "In progress",
      completed: "Completed",
      priority: "Priority",
      low: "Low",
      medium: "Medium",
      high: "High",
      category: "Category",
      categoryPlaceholder: "e.g. Work",
      dueDate: "Due date",
      searchPlaceholder: "Search tasks...",
      all: "All",
      allPriorities: "All priorities",
      allCategories: "All categories",
      sortCreated: "Sort: Created",
      sortDue: "Sort: Due date",
      sortPriority: "Sort: Priority",
      sortTitle: "Sort: Title",
      total: "Total",
      pending: "Pending",
      overdue: "Overdue",
      overallProgress: "Overall Progress",
      noTasks: "No tasks here yet. Add one above!",
      editTask: "Edit Task",
      title: "Title",
      cancel: "Cancel",
      saveChanges: "Save Changes",
      loginWelcome: "Welcome to Task Manager",
      loginSub: "Log in or create an account to get started",
      login: "Log In",
      register: "Register",
      createAccount: "Create Account",
      username: "Username",
      password: "Password",
      forgotPassword: "Forgot password?",
      newPassword: "New password",
      confirmNewPassword: "Confirm new password",
      resetPassword: "Reset Password",
      backToLogin: "Back to log in",
      profile: "Profile",
      appearance: "Appearance",
      language: "Language",
      loggedInAs: "Logged in as",
      changePassword: "Change Password",
      currentPassword: "Current password",
      updatePassword: "Update Password",
      theme: "Theme",
      light: "Light",
      dark: "Dark",
      system: "System",
      errEnterBoth: "Please enter a username and password.",
      errInvalidLogin: "Invalid username or password.",
      errUsernameTaken: "That username is already taken.",
      errPasswordMin: "Password must be at least 6 characters.",
      errEnterUsername: "Please enter your username.",
      errPassMismatch: "Passwords do not match.",
      errNoAccount: "No account found for that username.",
      resetSuccess: "Password reset successfully. Please log in.",
      errCurrentWrong: "Current password is incorrect.",
      pwdUpdated: "Password updated successfully.",
      editTaskAria: "Edit task",
      deleteTaskAria: "Delete task",
      closeAria: "Close",
      prevMonth: "Previous month",
      nextMonth: "Next month",
      hasTasks: "Has tasks",
      deleteTask: "Delete task",
      confirmDelete: "Are you sure you want to delete this task? This cannot be undone.",
      delete: "Delete",
      description: "Description",
      descriptionPlaceholder: "Add a short description (optional)",
      showMore: "Show more",
      showLess: "Show less",
      badgeEarned: "Badge earned!",
      soundEffects: "Sound effects",
      soundTheme: "Sound theme",
      themeDefault: "Default",
      themeSoft: "Soft",
      themeRetro: "Retro",
      themeEcho: "Echo",
      volume: "Volume",
      quotes: "Quotes",
      progress: "Progress",
      tasks: "Tasks",
      myTasks: "My Tasks",
      calendar: "Calendar",
      categories: "Categories",
      streak: "Streak",
      notifications: "Notifications",
      noNotifications: "No notifications",
      overdue: "Overdue",
    },
    es: {
      appTitle: "Administrador de Tareas",
      tagline: "Organiza tu día, una tarea a la vez",
      logout: "Cerrar sesión",
      settings: "Configuración",
      addNewTask: "Añadir nueva tarea",
      taskTitlePlaceholder: "¿Qué hay que hacer?",
      addTask: "Añadir tarea",
      status: "Estado",
      notStarted: "Sin empezar",
      inProgress: "En curso",
      completed: "Completada",
      priority: "Prioridad",
      low: "Baja",
      medium: "Media",
      high: "Alta",
      category: "Categoría",
      categoryPlaceholder: "p. ej. Trabajo",
      dueDate: "Fecha límite",
      searchPlaceholder: "Buscar tareas...",
      all: "Todas",
      allPriorities: "Todas las prioridades",
      allCategories: "Todas las categorías",
      sortCreated: "Ordenar: Creadas",
      sortDue: "Ordenar: Fecha límite",
      sortPriority: "Ordenar: Prioridad",
      sortTitle: "Ordenar: Título",
      total: "Total",
      pending: "Pendientes",
      overdue: "Vencidas",
      overallProgress: "Progreso general",
      noTasks: "Aún no hay tareas. ¡Añade una arriba!",
      editTask: "Editar tarea",
      title: "Título",
      cancel: "Cancelar",
      saveChanges: "Guardar cambios",
      loginWelcome: "Bienvenido al Administrador de Tareas",
      loginSub: "Inicia sesión o crea una cuenta para empezar",
      login: "Iniciar sesión",
      register: "Registrarse",
      createAccount: "Crear cuenta",
      username: "Nombre de usuario",
      password: "Contraseña",
      forgotPassword: "¿Olvidaste tu contraseña?",
      newPassword: "Nueva contraseña",
      confirmNewPassword: "Confirmar nueva contraseña",
      resetPassword: "Restablecer contraseña",
      backToLogin: "Volver a iniciar sesión",
      profile: "Perfil",
      appearance: "Apariencia",
      language: "Idioma",
      loggedInAs: "Sesión iniciada como",
      changePassword: "Cambiar contraseña",
      currentPassword: "Contraseña actual",
      updatePassword: "Actualizar contraseña",
      theme: "Tema",
      light: "Claro",
      dark: "Oscuro",
      system: "Sistema",
      errEnterBoth: "Introduce un nombre de usuario y una contraseña.",
      errInvalidLogin: "Nombre de usuario o contraseña no válidos.",
      errUsernameTaken: "Ese nombre de usuario ya existe.",
      errPasswordMin: "La contraseña debe tener al menos 6 caracteres.",
      errEnterUsername: "Introduce tu nombre de usuario.",
      errPassMismatch: "Las contraseñas no coinciden.",
      errNoAccount: "No se encontró ninguna cuenta con ese nombre de usuario.",
      resetSuccess: "Contraseña restablecida correctamente. Inicia sesión.",
      errCurrentWrong: "La contraseña actual es incorrecta.",
      pwdUpdated: "Contraseña actualizada correctamente.",
      editTaskAria: "Editar tarea",
      deleteTaskAria: "Eliminar tarea",
      closeAria: "Cerrar",
      prevMonth: "Mes anterior",
      nextMonth: "Mes siguiente",
      hasTasks: "Tiene tareas",
      deleteTask: "Eliminar tarea",
      confirmDelete: "¿Estás seguro de que quieres eliminar esta tarea? Esta acción no se puede deshacer.",
      delete: "Eliminar",
      description: "Descripción",
      descriptionPlaceholder: "Añade una breve descripción (opcional)",
      showMore: "Ver más",
      showLess: "Ver menos",
      badgeEarned: "¡Insignia ganada!",
      soundEffects: "Efectos de sonido",
      soundTheme: "Tema de sonido",
      themeDefault: "Predeterminado",
      themeSoft: "Suave",
      themeRetro: "Retro",
      themeEcho: "Eco",
      volume: "Volumen",
      quotes: "Frases",
      progress: "Progreso",
      tasks: "Tareas",
      myTasks: "Mis tareas",
      calendar: "Calendario",
      categories: "Categorías",
      streak: "Racha",
      notifications: "Notificaciones",
      noNotifications: "Sin notificaciones",
      overdue: "Atrasada",
    },
    fr: {
      appTitle: "Gestionnaire de tâches",
      tagline: "Organisez votre journée, une tâche à la fois",
      logout: "Se déconnecter",
      settings: "Paramètres",
      addNewTask: "Ajouter une nouvelle tâche",
      taskTitlePlaceholder: "Que faut-il faire ?",
      addTask: "Ajouter la tâche",
      status: "Statut",
      notStarted: "Non commencé",
      inProgress: "En cours",
      completed: "Terminée",
      priority: "Priorité",
      low: "Basse",
      medium: "Moyenne",
      high: "Haute",
      category: "Catégorie",
      categoryPlaceholder: "p. ex. Travail",
      dueDate: "Date d'échéance",
      searchPlaceholder: "Rechercher des tâches...",
      all: "Toutes",
      allPriorities: "Toutes les priorités",
      allCategories: "Toutes les catégories",
      sortCreated: "Trier : Créées",
      sortDue: "Trier : Échéance",
      sortPriority: "Trier : Priorité",
      sortTitle: "Trier : Titre",
      total: "Total",
      pending: "En attente",
      overdue: "En retard",
      overallProgress: "Progression globale",
      noTasks: "Pas encore de tâches. Ajoutez-en une ci-dessus !",
      editTask: "Modifier la tâche",
      title: "Titre",
      cancel: "Annuler",
      saveChanges: "Enregistrer les modifications",
      loginWelcome: "Bienvenue sur Gestionnaire de tâches",
      loginSub: "Connectez-vous ou créez un compte pour commencer",
      login: "Se connecter",
      register: "S'inscrire",
      createAccount: "Créer un compte",
      username: "Nom d'utilisateur",
      password: "Mot de passe",
      forgotPassword: "Mot de passe oublié ?",
      newPassword: "Nouveau mot de passe",
      confirmNewPassword: "Confirmer le nouveau mot de passe",
      resetPassword: "Réinitialiser le mot de passe",
      backToLogin: "Retour à la connexion",
      profile: "Profil",
      appearance: "Apparence",
      language: "Langue",
      loggedInAs: "Connecté en tant que",
      changePassword: "Changer le mot de passe",
      currentPassword: "Mot de passe actuel",
      updatePassword: "Mettre à jour le mot de passe",
      theme: "Thème",
      light: "Clair",
      dark: "Sombre",
      system: "Système",
      errEnterBoth: "Veuillez saisir un nom d'utilisateur et un mot de passe.",
      errInvalidLogin: "Nom d'utilisateur ou mot de passe invalide.",
      errUsernameTaken: "Ce nom d'utilisateur est déjà pris.",
      errPasswordMin: "Le mot de passe doit contenir au moins 6 caractères.",
      errEnterUsername: "Veuillez saisir votre nom d'utilisateur.",
      errPassMismatch: "Les mots de passe ne correspondent pas.",
      errNoAccount: "Aucun compte trouvé pour ce nom d'utilisateur.",
      resetSuccess: "Mot de passe réinitialisé. Veuillez vous connecter.",
      errCurrentWrong: "Le mot de passe actuel est incorrect.",
      pwdUpdated: "Mot de passe mis à jour avec succès.",
      editTaskAria: "Modifier la tâche",
      deleteTaskAria: "Supprimer la tâche",
      closeAria: "Fermer",
      prevMonth: "Mois précédent",
      nextMonth: "Mois suivant",
      hasTasks: "A des tâches",
      deleteTask: "Supprimer la tâche",
      confirmDelete: "Êtes-vous sûr de vouloir supprimer cette tâche ? Cette action est irréversible.",
      delete: "Supprimer",
      description: "Description",
      descriptionPlaceholder: "Ajoutez une brève description (facultatif)",
      showMore: "Voir plus",
      showLess: "Voir moins",
      badgeEarned: "Badge débloqué !",
      soundEffects: "Effets sonores",
      soundTheme: "Thème sonore",
      themeDefault: "Par défaut",
      themeSoft: "Doux",
      themeRetro: "Rétro",
      themeEcho: "Écho",
      volume: "Volume",
      quotes: "Citations",
      progress: "Progression",
      tasks: "Tâches",
      myTasks: "Mes tâches",
      calendar: "Calendrier",
      categories: "Catégories",
      streak: "Série",
      notifications: "Notifications",
      noNotifications: "Aucune notification",
      overdue: "En retard",
    },
    hi: {
      appTitle: "कार्य प्रबंधक",
      tagline: "अपना दिन व्यवस्थित करें, एक समय में एक कार्य",
      logout: "लॉग आउट",
      settings: "सेटिंग्स",
      addNewTask: "नया कार्य जोड़ें",
      taskTitlePlaceholder: "क्या करना है?",
      addTask: "कार्य जोड़ें",
      status: "स्थिति",
      notStarted: "शुरू नहीं किया",
      inProgress: "प्रगति में",
      completed: "पूर्ण",
      priority: "प्राथमिकता",
      low: "कम",
      medium: "मध्यम",
      high: "उच्च",
      category: "श्रेणी",
      categoryPlaceholder: "जैसे काम",
      dueDate: "नियत तिथि",
      searchPlaceholder: "कार्य खोजें...",
      all: "सभी",
      allPriorities: "सभी प्राथमिकताएँ",
      allCategories: "सभी श्रेणियाँ",
      sortCreated: "क्रमबद्ध करें: बनाए गए",
      sortDue: "क्रमबद्ध करें: नियत तिथि",
      sortPriority: "क्रमबद्ध करें: प्राथमिकता",
      sortTitle: "क्रमबद्ध करें: शीर्षक",
      total: "कुल",
      pending: "लंबित",
      overdue: "विलंबित",
      overallProgress: "समग्र प्रगति",
      noTasks: "अभी कोई कार्य नहीं है। ऊपर एक जोड़ें!",
      editTask: "कार्य संपादित करें",
      title: "शीर्षक",
      cancel: "रद्द करें",
      saveChanges: "परिवर्तन सहेजें",
      loginWelcome: "कार्य प्रबंधक में आपका स्वागत है",
      loginSub: "शुरू करने के लिए लॉग इन करें या खाता बनाएं",
      login: "लॉग इन करें",
      register: "पंजीकरण करें",
      createAccount: "खाता बनाएं",
      username: "उपयोगकर्ता नाम",
      password: "पासवर्ड",
      forgotPassword: "पासवर्ड भूल गए?",
      newPassword: "नया पासवर्ड",
      confirmNewPassword: "नया पासवर्ड की पुष्टि करें",
      resetPassword: "पासवर्ड रीसेट करें",
      backToLogin: "लॉग इन पर वापस जाएं",
      profile: "प्रोफ़ाइल",
      appearance: "रूप",
      language: "भाषा",
      loggedInAs: "इस रूप में लॉग इन",
      changePassword: "पासवर्ड बदलें",
      currentPassword: "वर्तमान पासवर्ड",
      updatePassword: "पासवर्ड अपडेट करें",
      theme: "थीम",
      light: "हल्का",
      dark: "गहरा",
      system: "सिस्टम",
      errEnterBoth: "कृपया उपयोगकर्ता नाम और पासवर्ड दर्ज करें।",
      errInvalidLogin: "उपयोगकर्ता नाम या पासवर्ड गलत है।",
      errUsernameTaken: "यह उपयोगकर्ता नाम पहले से मौजूद है।",
      errPasswordMin: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।",
      errEnterUsername: "कृपया अपना उपयोगकर्ता नाम दर्ज करें।",
      errPassMismatch: "पासवर्ड मेल नहीं खाते।",
      errNoAccount: "इस उपयोगकर्ता नाम के लिए कोई खाता नहीं मिला।",
      resetSuccess: "पासवर्ड सफलतापूर्वक रीसेट हुआ। कृपया लॉग इन करें।",
      errCurrentWrong: "वर्तमान पासवर्ड गलत है।",
      pwdUpdated: "पासवर्ड सफलतापूर्वक अपडेट हुआ।",
      editTaskAria: "कार्य संपादित करें",
      deleteTaskAria: "कार्य हटाएं",
      closeAria: "बंद करें",
      prevMonth: "पिछला महीना",
      nextMonth: "अगला महीना",
      hasTasks: "कार्य हैं",
      deleteTask: "कार्य हटाएं",
      confirmDelete: "क्या आप वाकई यह कार्य हटाना चाहते हैं? इसे पूर्ववत नहीं किया जा सकता।",
      delete: "हटाएं",
      description: "विवरण",
      descriptionPlaceholder: "संक्षिप्त विवरण जोड़ें (वैकल्पिक)",
      showMore: "और देखें",
      showLess: "कम देखें",
      badgeEarned: "बैज अर्जित किया!",
      soundEffects: "ध्वनि प्रभाव",
      soundTheme: "ध्वनि थीम",
      themeDefault: "डिफ़ॉल्ट",
      themeSoft: "कोमल",
      themeRetro: "रेट्रो",
      themeEcho: "इको",
      volume: "वॉल्यूम",
      quotes: "उद्धरण",
      progress: "प्रगति",
      tasks: "कार्य",
      myTasks: "मेरे कार्य",
      calendar: "कैलेंडर",
      categories: "श्रेणियाँ",
      streak: "स्ट्रीक",
      notifications: "सूचनाएं",
      noNotifications: "कोई सूचना नहीं",
      overdue: "अतिदेय",
    },
  };

  const LOCALES = { en: "en-US", es: "es", fr: "fr", hi: "hi-IN" };
  const DEFAULT_PREFS = { theme: "light", lang: "en", sound: true, volume: 0.8, soundTheme: "default" };

  const QUOTES = {
    en: [
      { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
      { text: "Well done is better than well said.", author: "Benjamin Franklin" },
      { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
      { text: "It always seems impossible until it is done.", author: "Nelson Mandela" },
      { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
      { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
      { text: "Small deeds done are better than great deeds planned.", author: "Peter Marshall" },
      { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
    ],
    es: [
      { text: "El secreto para avanzar es comenzar.", author: "Mark Twain" },
      { text: "Lo bien hecho es mejor que lo bien dicho.", author: "Benjamin Franklin" },
      { text: "La mejor forma de predecir el futuro es crearlo.", author: "Peter Drucker" },
      { text: "Siempre parece imposible hasta que se hace.", author: "Nelson Mandela" },
      { text: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.", author: "Robert Collier" },
      { text: "Haz hoy algo por lo que tu yo del futuro te lo agradezca.", author: "Sean Patrick Flanery" },
      { text: "Mejor una pequeña acción que un gran plan.", author: "Peter Marshall" },
    ],
    fr: [
      { text: "Le secret pour avancer est de commencer.", author: "Mark Twain" },
      { text: "Mieux vaut bien faire que bien dire.", author: "Benjamin Franklin" },
      { text: "La meilleure façon de prédire l'avenir, c'est de le créer.", author: "Peter Drucker" },
      { text: "Cela semble toujours impossible jusqu'à ce qu'on le fasse.", author: "Nelson Mandela" },
      { text: "Le succès est la somme de petits efforts répétés jour après jour.", author: "Robert Collier" },
      { text: "Fais aujourd'hui quelque chose dont ton futur toi te remerciera.", author: "Sean Patrick Flanery" },
    ],
    hi: [
      { text: "आगे बढ़ने का रहस्य शुरू करना है।", author: "मार्क ट्वेन" },
      { text: "अच्छा कहने से अच्छा काम करना बेहतर है।", author: "बेंजामिन फ्रैंकलिन" },
      { text: "भविष्य की भविष्यवाणी करने का सबसे अच्छा तरीका उसे बनाना है।", author: "पीटर ड्रकर" },
      { text: "यह हमेशा असंभव लगता है जब तक कि यह पूरा न हो जाए।", author: "नेल्सन मंडेला" },
      { text: "सफलता छोटे प्रयासों का योग है, जो दिन-ब-दिन दोहराए जाते हैं।", author: "रॉबर्ट कोलियर" },
      { text: "आज कुछ ऐसा करो जिसके लिए आपका भविष्य आपका आभारी हो।", author: "सीन पैट्रिक फ्लैनरी" },
    ],
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREF_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return Object.assign({}, DEFAULT_PREFS, parsed);
    } catch (e) {
      return Object.assign({}, DEFAULT_PREFS);
    }
  }

  const prefs = loadPrefs();

  function storageKey() {
    return "task-manager-tasks-" + (state.currentUser || "guest");
  }

  function t(key) {
    const table = I18N[prefs.lang] || I18N.en;
    return table[key] || I18N.en[key] || key;
  }

  const state = {
    currentUser: null,
    tasks: [],
    search: "",
    status: "all",
    priority: "all",
    category: "all",
    sort: "created",
    editingId: null,
    pendingDeleteId: null,
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
  };

  const els = {
    loginScreen: document.getElementById("login-screen"),
    app: document.querySelector(".app"),
    loginForm: document.getElementById("login-form"),
    loginUsername: document.getElementById("login-username"),
    loginPassword: document.getElementById("login-password"),
    tabLogin: document.getElementById("tab-login"),
    tabRegister: document.getElementById("tab-register"),
    authError: document.getElementById("auth-error"),
    authSubmit: document.getElementById("auth-submit"),
    forgotBtn: document.getElementById("forgot-btn"),
    resetForm: document.getElementById("reset-form"),
    resetUsername: document.getElementById("reset-username"),
    resetPassword: document.getElementById("reset-password"),
    resetConfirm: document.getElementById("reset-confirm"),
    resetError: document.getElementById("reset-error"),
    backToLoginBtn: document.getElementById("back-to-login-btn"),
    sessionBar: document.getElementById("session-bar"),
    sessionUser: document.getElementById("session-user"),
    profileBtn: document.getElementById("profile-btn"),
    sidebar: document.getElementById("sidebar"),
    sideButtons: document.querySelectorAll(".side-btn[data-go]"),
    sideSettings: document.getElementById("side-settings"),
    sideLogout: document.getElementById("side-logout"),
    settingsModal: document.getElementById("settings-modal"),
    closeSettings: document.getElementById("close-settings"),
    settingsTabs: document.querySelectorAll(".settings-tab"),
    settingsPanes: document.querySelectorAll(".settings-pane"),
    settingsAvatar: document.getElementById("settings-avatar"),
    settingsUsername: document.getElementById("settings-username"),
    themeSelect: document.getElementById("theme-select"),
    langSelect: document.getElementById("lang-select"),
    soundToggle: document.getElementById("sound-toggle"),
    soundOptions: document.getElementById("sound-options"),
    soundTheme: document.getElementById("sound-theme"),
    volumeSlider: document.getElementById("volume-slider"),
    volumeValue: document.getElementById("volume-value"),
    cpForm: document.getElementById("change-password-form"),
    cpCurrent: document.getElementById("cp-current"),
    cpNew: document.getElementById("cp-new"),
    cpConfirm: document.getElementById("cp-confirm"),
    cpMessage: document.getElementById("cp-message"),
    form: document.getElementById("task-form"),
    title: document.getElementById("task-title"),
    status: document.getElementById("task-status"),
    priority: document.getElementById("task-priority"),
    category: document.getElementById("task-category"),
    description: document.getElementById("task-description"),
    due: document.getElementById("task-due"),
    search: document.getElementById("search-input"),
    filterStatus: document.getElementById("filter-status"),
    filterPriority: document.getElementById("filter-priority"),
    filterCategory: document.getElementById("filter-category"),
    sort: document.getElementById("sort-by"),
    list: document.getElementById("task-list"),
    emptyState: document.getElementById("empty-state"),
    stats: document.getElementById("stats"),
    progressPercent: document.getElementById("progress-percent"),
    progressFill: document.getElementById("progress-fill"),
    quoteText: document.getElementById("quote-text"),
    quoteAuthor: document.getElementById("quote-author"),
    quoteRefresh: document.getElementById("quote-refresh"),
    calPrev: document.getElementById("cal-prev"),
    calNext: document.getElementById("cal-next"),
    calTitle: document.getElementById("calendar-title"),
    calWeekdays: document.getElementById("calendar-weekdays"),
    calGrid: document.getElementById("calendar-grid"),
    confirmModal: document.getElementById("confirm-modal"),
    confirmMessage: document.getElementById("confirm-message"),
    confirmCancel: document.getElementById("confirm-cancel"),
    confirmOk: document.getElementById("confirm-ok"),
    toast: document.getElementById("toast"),
    modal: document.getElementById("edit-modal"),
    editForm: document.getElementById("edit-form"),
    editTitle: document.getElementById("edit-title"),
    editStatus: document.getElementById("edit-status"),
    editPriority: document.getElementById("edit-priority"),
    editCategory: document.getElementById("edit-category"),
    editDescription: document.getElementById("edit-description"),
    editDue: document.getElementById("edit-due"),
    cancelEdit: document.getElementById("cancel-edit"),
    streakPanel: document.getElementById("streak-panel"),
    streakCount: document.getElementById("streak-count"),
    todayDate: document.getElementById("today-date"),
    notifBtn: document.getElementById("notif-btn"),
    notifWrap: document.querySelector(".notif-wrap"),
    notifBadge: document.getElementById("notif-badge"),
    notifPanel: document.getElementById("notif-panel"),
    notifList: document.getElementById("notif-list"),
    notifEmpty: document.getElementById("notif-empty"),
  };

  /* ---- Preferences: theme & language ---- */

  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    } catch (e) {
      console.error("Failed to save preferences:", e);
    }
  }

  function resolveTheme(pref) {
    if (pref === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return pref === "dark" ? "dark" : "light";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", resolveTheme(prefs.theme));
  }

  function renderTodayDate() {
    const locale = LOCALES[prefs.lang] || "en-US";
    const now = new Date();
    els.todayDate.textContent = now.toLocaleDateString(locale, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function applyLanguage() {
    document.documentElement.lang = prefs.lang;
    document.title = t("appTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });
    els.authSubmit.textContent = els.tabLogin.classList.contains("active") ? t("login") : t("createAccount");
    renderTodayDate();
    renderQuote();
    renderCalendar();
    render();
  }

  /* ---- Tasks ---- */

  function loadTasks() {
    try {
      const raw = localStorage.getItem(storageKey());
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.map(function (task) {
        if (!task.status) {
          task.status = task.completed ? "completed" : "not-started";
        }
        delete task.completed;
        return task;
      });
    } catch (e) {
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(state.tasks));
    } catch (e) {
      console.error("Failed to save tasks:", e);
    }
  }

  /* ---- Streak tracking ---- */

  function streakKey() {
    return "task-manager-streak-" + (state.currentUser || "guest");
  }

  function loadStreak() {
    try {
      const parsed = JSON.parse(localStorage.getItem(streakKey()));
      if (parsed && typeof parsed.count === "number" && typeof parsed.lastDate === "string") {
        return parsed;
      }
    } catch (e) {
      /* ignore */
    }
    return { count: 0, lastDate: null };
  }

  function saveStreak(streak) {
    try {
      localStorage.setItem(streakKey(), JSON.stringify(streak));
    } catch (e) {
      console.error("Failed to save streak:", e);
    }
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function isoDate(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + (offsetDays || 0));
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function updateStreakOnComplete() {
    if (!state.currentUser) return;
    const streak = loadStreak();
    const today = isoDate(0);
    if (streak.lastDate === today) return;
    streak.count = streak.lastDate === isoDate(-1) ? streak.count + 1 : 1;
    streak.lastDate = today;
    saveStreak(streak);
    renderStreak();
  }

  function renderStreak() {
    const streak = state.currentUser ? loadStreak() : { count: 0 };
    els.streakCount.textContent = String(streak.count || 0);
  }

  /* ---- Notifications ---- */

  function getNotifications() {
    if (!state.currentUser) return [];
    const todayStr = isoDate(0);
    return state.tasks.filter(function (task) {
      return !isCompleted(task) && task.due && task.due <= todayStr;
    });
  }

  function renderNotifications() {
    const items = getNotifications();
    els.notifBadge.textContent = String(items.length);
    els.notifBadge.classList.toggle("hidden", items.length === 0);
    els.notifList.innerHTML = "";
    els.notifEmpty.classList.toggle("hidden", items.length !== 0);

    items.forEach(function (task) {
      const li = document.createElement("li");
      li.className = "notif-item" + (task.due < isoDate(0) ? " overdue" : "");
      li.setAttribute("role", "button");
      li.tabIndex = 0;

      const title = document.createElement("div");
      title.className = "notif-title";
      title.textContent = task.title;

      const meta = document.createElement("div");
      meta.className = "notif-meta";
      meta.textContent = (task.due < isoDate(0) ? t("overdue") + " \u00b7 " : "") + formatDueDate(task.due);

      li.appendChild(title);
      li.appendChild(meta);
      li.addEventListener("click", function () {
        closeNotifPanel();
        openEditModal(task);
      });
      els.notifList.appendChild(li);
    });
  }

  function closeNotifPanel() {
    els.notifPanel.classList.add("hidden");
  }

  function toggleNotifPanel() {
    els.notifPanel.classList.toggle("hidden");
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function formatDueDate(value) {
    const date = new Date(value + "T00:00:00");
    return date.toLocaleDateString(LOCALES[prefs.lang] || "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function isCompleted(task) {
    return task.status === "completed";
  }

  function isOverdue(task) {
    if (!task.due || isCompleted(task)) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(task.due + "T00:00:00") < today;
  }

  function statusMeta(status) {
    if (status === "in-progress") return { text: t("inProgress"), cls: "status-in-progress" };
    if (status === "completed") return { text: t("completed"), cls: "status-completed" };
    return { text: t("notStarted"), cls: "status-not-started" };
  }

  /* ---- Auth ---- */

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  async function hashPassword(password) {
    const data = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function setError(message) {
    els.authError.textContent = message;
    els.authError.classList.remove("hidden");
  }

  function clearError() {
    els.authError.textContent = "";
    els.authError.classList.add("hidden");
  }

  function setResetError(message) {
    els.resetError.textContent = message;
    els.resetError.classList.remove("hidden");
  }

  function showResetForm() {
    clearError();
    els.loginForm.classList.add("hidden");
    els.resetForm.classList.remove("hidden");
    els.resetUsername.focus();
  }

  function hideResetForm() {
    els.resetError.classList.add("hidden");
    els.resetForm.classList.add("hidden");
    els.loginForm.classList.remove("hidden");
  }

  async function handleResetSubmit(event) {
    event.preventDefault();
    setResetError("");

    const username = els.resetUsername.value.trim().toLowerCase();
    const password = els.resetPassword.value;
    const confirm = els.resetConfirm.value;

    if (!username) {
      setResetError(t("errEnterUsername"));
      return;
    }
    if (password.length < 6) {
      setResetError(t("errPasswordMin"));
      return;
    }
    if (password !== confirm) {
      setResetError(t("errPassMismatch"));
      return;
    }

    const users = loadUsers();
    if (!users[username]) {
      setResetError(t("errNoAccount"));
      return;
    }

    users[username] = await hashPassword(password);
    saveUsers(users);
    els.resetPassword.value = "";
    els.resetConfirm.value = "";
    hideResetForm();
    els.loginUsername.value = username;
    els.loginPassword.focus();
    els.authError.textContent = t("resetSuccess");
    els.authError.classList.remove("hidden");
  }

  function switchAuthMode(mode) {
    clearError();
    hideResetForm();
    const isLogin = mode === "login";
    els.tabLogin.classList.toggle("active", isLogin);
    els.tabRegister.classList.toggle("active", !isLogin);
    els.tabLogin.setAttribute("aria-selected", String(isLogin));
    els.tabRegister.setAttribute("aria-selected", String(!isLogin));
    els.loginPassword.autocomplete = isLogin ? "current-password" : "new-password";
    els.authSubmit.textContent = isLogin ? t("login") : t("createAccount");
    els.loginUsername.focus();
  }

  function setAuthenticated(username) {
    state.currentUser = username;
    localStorage.setItem(SESSION_KEY, username);
    state.tasks = loadTasks();
    els.sessionUser.textContent = username;
    els.profileBtn.textContent = username.charAt(0).toUpperCase();
    els.sessionBar.classList.remove("hidden");
    els.sidebar.classList.remove("hidden");
    els.loginScreen.classList.add("hidden");
    els.app.classList.remove("hidden");
    clearError();
    renderStreak();
    els.streakPanel.classList.remove("hidden");
    render();
  }

  function logout() {
    state.currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    state.tasks = [];
    els.sessionBar.classList.add("hidden");
    els.sidebar.classList.add("hidden");
    els.profileBtn.textContent = "";
    els.app.classList.add("hidden");
    els.loginScreen.classList.remove("hidden");
    els.streakPanel.classList.add("hidden");
    els.loginForm.reset();
    closeSettings();
    switchAuthMode("login");
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();
    clearError();

    const username = els.loginUsername.value.trim().toLowerCase();
    const password = els.loginPassword.value;
    if (!username || !password) {
      setError(t("errEnterBoth"));
      return;
    }

    const isLogin = els.tabLogin.classList.contains("active");
    const users = loadUsers();
    const hash = await hashPassword(password);

    if (isLogin) {
      if (!users[username] || users[username] !== hash) {
        setError(t("errInvalidLogin"));
        return;
      }
      setAuthenticated(username);
    } else {
      if (users[username]) {
        setError(t("errUsernameTaken"));
        return;
      }
      if (password.length < 6) {
        setError(t("errPasswordMin"));
        return;
      }
      users[username] = hash;
      saveUsers(users);
      setAuthenticated(username);
    }
  }

  let lastQuoteIndex = -1;

  function renderQuote() {
    const list = QUOTES[prefs.lang] || QUOTES.en;
    let index;
    do {
      index = Math.floor(Math.random() * list.length);
    } while (list.length > 1 && index === lastQuoteIndex);
    lastQuoteIndex = index;
    els.quoteText.textContent = list[index].text;
    els.quoteAuthor.textContent = "\u2014 " + list[index].author;
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function toIso(year, month, day) {
    return year + "-" + pad2(month + 1) + "-" + pad2(day);
  }

  function renderCalendar() {
    const locale = LOCALES[prefs.lang] || "en-US";

    const base = new Date(2021, 0, 4);
    let weekdays = "";
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      weekdays += "<span>" + d.toLocaleDateString(locale, { weekday: "short" }) + "</span>";
    }
    els.calWeekdays.innerHTML = weekdays;

    const first = new Date(state.calYear, state.calMonth, 1);
    els.calTitle.textContent = first.toLocaleDateString(locale, { month: "long", year: "numeric" });

    const offset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const dueDates = new Set(state.tasks.map(function (task) { return task.due; }).filter(Boolean));

    const now = new Date();
    const todayIso = toIso(now.getFullYear(), now.getMonth(), now.getDate());

    els.calGrid.innerHTML = "";
    for (let i = 0; i < offset; i++) {
      const cell = document.createElement("div");
      cell.className = "cal-day empty";
      els.calGrid.appendChild(cell);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement("div");
      cell.className = "cal-day";
      cell.textContent = d;
      const iso = toIso(state.calYear, state.calMonth, d);
      if (dueDates.has(iso)) cell.classList.add("has-task");
      if (iso === todayIso) cell.classList.add("today");
      els.calGrid.appendChild(cell);
    }
  }

  function changeMonth(delta) {
    state.calMonth += delta;
    if (state.calMonth < 0) {
      state.calMonth = 11;
      state.calYear -= 1;
    } else if (state.calMonth > 11) {
      state.calMonth = 0;
      state.calYear += 1;
    }
    renderCalendar();
  }

  /* ---- Settings ---- */

  function showSettingsTab(tab) {
    els.settingsTabs.forEach(function (btn) {
      const active = btn.getAttribute("data-settings-tab") === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    els.settingsPanes.forEach(function (pane) {
      pane.classList.toggle("hidden", pane.getAttribute("data-settings-pane") !== tab);
    });
  }

  function openSettings() {
    els.settingsAvatar.textContent = state.currentUser.charAt(0).toUpperCase();
    els.settingsUsername.textContent = state.currentUser;
    els.themeSelect.value = prefs.theme;
    els.langSelect.value = prefs.lang;
    els.soundToggle.checked = prefs.sound;
    els.soundTheme.value = prefs.soundTheme;
    els.volumeSlider.value = Math.round(prefs.volume * 100);
    els.volumeValue.textContent = Math.round(prefs.volume * 100) + "%";
    els.soundOptions.classList.toggle("hidden", !prefs.sound);
    els.cpMessage.classList.add("hidden");
    els.cpForm.reset();
    showSettingsTab("profile");
    els.settingsModal.classList.remove("hidden");
  }

  function closeSettings() {
    els.settingsModal.classList.add("hidden");
  }

  function setCpMessage(message, isError) {
    els.cpMessage.textContent = message;
    els.cpMessage.classList.toggle("hidden", !message);
    els.cpMessage.classList.toggle("success", !isError);
  }

  async function handleChangePassword(event) {
    event.preventDefault();
    const current = els.cpCurrent.value;
    const next = els.cpNew.value;
    const confirm = els.cpConfirm.value;

    if (!current || !next || !confirm) {
      setCpMessage(t("errEnterBoth"), true);
      return;
    }
    if (next.length < 6) {
      setCpMessage(t("errPasswordMin"), true);
      return;
    }
    if (next !== confirm) {
      setCpMessage(t("errPassMismatch"), true);
      return;
    }

    const users = loadUsers();
    if (users[state.currentUser] !== (await hashPassword(current))) {
      setCpMessage(t("errCurrentWrong"), true);
      return;
    }

    users[state.currentUser] = await hashPassword(next);
    saveUsers(users);
    els.cpForm.reset();
    setCpMessage(t("pwdUpdated"), false);
  }

  /* ---- Sound effects ---- */

  const SOUND_THEMES = {
    default: {
      type: "sine",
      add: [[523.25, 0, 0.12], [659.25, 0.09, 0.18]],
      complete: [[659.25, 0, 0.15], [783.99, 0.1, 0.15], [1046.5, 0.2, 0.25]],
    },
    soft: {
      type: "sine",
      add: [[392, 0, 0.2], [523.25, 0.12, 0.3]],
      complete: [[523.25, 0, 0.25], [659.25, 0.12, 0.3], [783.99, 0.24, 0.4]],
    },
    retro: {
      type: "square",
      add: [[660, 0, 0.08], [880, 0.07, 0.12]],
      complete: [[880, 0, 0.1], [880, 0.12, 0.1], [1320, 0.24, 0.2]],
    },
    echo: {
      type: "triangle",
      add: [[440, 0, 0.3], [440, 0.18, 0.25]],
      complete: [[660, 0, 0.35], [880, 0.15, 0.35], [1320, 0.3, 0.4]],
    },
  };

  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, offset, duration, type, volume) {
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + offset;
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume || 0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.05);
    } catch (e) {
      /* ignore audio errors */
    }
  }

  function playPattern(notes) {
    notes.forEach(function (n) {
      playTone(n[0], n[1], n[2], SOUND_THEMES[prefs.soundTheme].type, 0.18 * prefs.volume);
    });
  }

  function playAddSound() {
    if (!prefs.sound) return;
    playPattern(SOUND_THEMES[prefs.soundTheme].add);
  }

  function playCompleteSound() {
    if (!prefs.sound) return;
    playPattern(SOUND_THEMES[prefs.soundTheme].complete);
  }

  let toastTimer = null;

  function showToast(message) {
    els.toast.innerHTML = '<span class="toast-star">\u2605</span><span>' + message + "</span>";
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.add("hidden");
    }, 2500);
  }

  /* ---- Task actions ---- */

  function addTask(event) {
    event.preventDefault();
    const title = els.title.value.trim();
    if (!title) return;

    state.tasks.unshift({
      id: uid(),
      title: title,
      status: els.status.value,
      priority: els.priority.value,
      category: els.category.value.trim(),
      description: els.description.value.trim(),
      due: els.due.value || null,
      createdAt: Date.now(),
    });

    saveTasks();
    els.form.reset();
    els.priority.value = "medium";
    els.status.value = "not-started";
    playAddSound();
    render();
  }

  function updateTask(id, patch) {
    const task = state.tasks.find((task) => task.id === id);
    if (!task) return;
    Object.assign(task, patch);
    saveTasks();
    render();
  }

  function deleteTask(id) {
    state.tasks = state.tasks.filter((task) => task.id !== id);
    saveTasks();
    render();
  }

  function openConfirmDelete(task) {
    state.pendingDeleteId = task.id;
    els.confirmMessage.textContent = t("confirmDelete") + ' "' + task.title + '"';
    els.confirmModal.classList.remove("hidden");
  }

  function closeConfirmDelete() {
    state.pendingDeleteId = null;
    els.confirmModal.classList.add("hidden");
  }

  function handleConfirmOk() {
    if (state.pendingDeleteId === null) return;
    deleteTask(state.pendingDeleteId);
    closeConfirmDelete();
  }

  function openEditModal(task) {
    state.editingId = task.id;
    els.editTitle.value = task.title;
    els.editStatus.value = task.status;
    els.editPriority.value = task.priority;
    els.editCategory.value = task.category || "";
    els.editDescription.value = task.description || "";
    els.editDue.value = task.due || "";
    els.modal.classList.remove("hidden");
    els.editTitle.focus();
  }

  function closeEditModal() {
    state.editingId = null;
    els.modal.classList.add("hidden");
  }

  function handleEditSubmit(event) {
    event.preventDefault();
    if (state.editingId === null) return;
    const title = els.editTitle.value.trim();
    if (!title) return;

    const task = state.tasks.find(function (task) {
      return task.id === state.editingId;
    });
    const wasCompleted = task ? isCompleted(task) : false;
    const nowCompleted = els.editStatus.value === "completed";

    updateTask(state.editingId, {
      title: title,
      status: els.editStatus.value,
      priority: els.editPriority.value,
      category: els.editCategory.value.trim(),
      description: els.editDescription.value.trim(),
      due: els.editDue.value || null,
    });
    if (nowCompleted && !wasCompleted) {
      updateStreakOnComplete();
      playCompleteSound();
      showToast(t("badgeEarned"));
    }
    closeEditModal();
  }

  /* ---- Filtering & rendering ---- */

  function getVisibleTasks() {
    const query = state.search.toLowerCase();
    const tasks = state.tasks.filter((task) => {
      if (state.status === "not-started" && task.status !== "not-started") return false;
      if (state.status === "in-progress" && task.status !== "in-progress") return false;
      if (state.status === "completed" && task.status !== "completed") return false;
      if (state.priority !== "all" && task.priority !== state.priority) return false;
      if (state.category !== "all" && task.category !== state.category) return false;
      if (query && !task.title.toLowerCase().includes(query) && !(task.category || "").toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });

    const key = {
      created: (task) => -task.createdAt,
      due: (task) => {
        if (!task.due) return Infinity;
        return task.due;
      },
      priority: (task) => -priorityRank[task.priority],
      title: (task) => task.title.toLowerCase(),
    }[state.sort];

    return tasks.sort((a, b) => {
      const aKey = key(a);
      const bKey = key(b);
      if (aKey === Infinity) return 1;
      if (bKey === Infinity) return -1;
      if (typeof aKey === "string") return aKey.localeCompare(bKey);
      return aKey - bKey;
    });
  }

  function renderCategoryFilter() {
    const categories = [...new Set(state.tasks.map((task) => task.category).filter(Boolean))].sort();
    els.filterCategory.innerHTML = '<option value="all" data-i18n="allCategories">' + t("allCategories") + "</option>";
    categories.forEach(function (c) {
      const option = document.createElement("option");
      option.value = c;
      option.textContent = c;
      if (state.category === c) option.selected = true;
      els.filterCategory.appendChild(option);
    });
  }

  function renderStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(isCompleted).length;
    const pending = total - completed;
    const overdue = tasks.filter(isOverdue).length;

    const bars = [
      { label: t("total"), value: total, pct: total ? 100 : 0, cls: "graph-total" },
      { label: t("pending"), value: pending, pct: total ? Math.round((pending / total) * 100) : 0, cls: "graph-pending" },
      { label: t("completed"), value: completed, pct: total ? Math.round((completed / total) * 100) : 0, cls: "graph-completed" },
      { label: t("overdue"), value: overdue, pct: total ? Math.round((overdue / total) * 100) : 0, cls: "graph-overdue" },
    ];

    els.stats.innerHTML = bars
      .map(function (bar) {
        return (
          '<div class="stat">' +
          '<div class="stat-value">' + bar.value + "</div>" +
          '<div class="stat-label">' + bar.label + "</div>" +
          '<div class="stat-graph" aria-hidden="true"><div class="stat-graph-fill ' + bar.cls + '" style="width:' + bar.pct + '%"></div></div>' +
          "</div>"
        );
      })
      .join("");
  }

  function createBadge(text, cls, extra) {
    const badge = document.createElement("span");
    badge.className = "badge " + cls + (extra ? " " + extra : "");
    badge.textContent = text;
    return badge;
  }

  function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task-item" + (isCompleted(task) ? " completed" : "");
    li.dataset.id = task.id;

    const check = document.createElement("input");
    check.type = "checkbox";
    check.className = "task-check";
    check.checked = isCompleted(task);
    check.addEventListener("change", function () {
      const nowCompleted = check.checked;
      const wasCompleted = isCompleted(task);
      updateTask(task.id, { status: nowCompleted ? "completed" : "not-started" });
      if (nowCompleted && !wasCompleted) {
        updateStreakOnComplete();
        playCompleteSound();
        showToast(t("badgeEarned"));
      }
    });

    const main = document.createElement("div");
    main.className = "task-main";

    const title = document.createElement("div");
    title.className = "task-title";
    title.textContent = task.title;

    if (isCompleted(task)) {
      const badge = document.createElement("span");
      badge.className = "achievement-badge";
      badge.textContent = "\u2605";
      badge.title = t("badgeEarned");
      title.insertBefore(badge, title.firstChild);
    }

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const statusBadge = statusMeta(task.status);
    meta.appendChild(createBadge(statusBadge.text, statusBadge.cls));
    meta.appendChild(createBadge(t(task.priority), "priority"));
    if (task.category) meta.appendChild(createBadge(task.category, "category"));
    if (task.due) {
      meta.appendChild(
        createBadge(formatDueDate(task.due), "due", isOverdue(task) ? "overdue" : null)
      );
    }

    main.appendChild(title);

    if (task.description) {
      const desc = document.createElement("div");
      desc.className = "task-desc";
      desc.textContent = task.description;

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "task-desc-toggle hidden";
      toggle.textContent = t("showMore");
      toggle.addEventListener("click", function () {
        const expanded = desc.classList.toggle("expanded");
        toggle.textContent = expanded ? t("showLess") : t("showMore");
      });

      main.appendChild(desc);
      main.appendChild(toggle);
    }

    main.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "icon-btn";
    editBtn.title = t("editTaskAria");
    editBtn.setAttribute("aria-label", t("editTaskAria"));
    editBtn.textContent = "\u270E";
    editBtn.addEventListener("click", function () {
      openEditModal(task);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "icon-btn danger";
    deleteBtn.title = t("deleteTaskAria");
    deleteBtn.setAttribute("aria-label", t("deleteTaskAria"));
    deleteBtn.textContent = "\u2715";
    deleteBtn.addEventListener("click", function () {
      openConfirmDelete(task);
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(check);
    li.appendChild(main);
    li.appendChild(actions);
    return li;
  }

  function renderProgressBar(tasks) {
    const total = tasks.length;
    const percent = total === 0 ? 0 : Math.round((tasks.filter(isCompleted).length / total) * 100);
    els.progressPercent.textContent = percent + "%";
    els.progressFill.style.width = percent + "%";
  }

  function render() {
    renderCategoryFilter();
    renderCalendar();
    renderNotifications();
    const visible = getVisibleTasks();
    renderStats(visible);
    renderProgressBar(state.tasks);

    els.list.innerHTML = "";
    if (visible.length === 0) {
      els.emptyState.classList.remove("hidden");
      return;
    }
    els.emptyState.classList.add("hidden");
    visible.forEach(function (task) {
      const li = createTaskElement(task);
      els.list.appendChild(li);
      const desc = li.querySelector(".task-desc");
      const toggle = li.querySelector(".task-desc-toggle");
      if (desc && toggle && desc.scrollHeight > desc.clientHeight + 2) {
        toggle.classList.remove("hidden");
      }
    });
  }

  /* ---- Sidebar navigation ---- */

  const SECTION_IDS = ["quote", "progress", "add", "categories", "tasks", "calendar"];

  function setActiveSide(id) {
    els.sideButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-go") === id);
    });
  }

  function scrollToSection(id) {
    const el = document.getElementById("sec-" + id);
    if (!el) return;
    setActiveSide(id);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function initScrollSpy() {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveSide(entry.target.getAttribute("data-section"));
          }
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    SECTION_IDS.forEach(function (id) {
      const el = document.getElementById("sec-" + id);
      if (el) {
        el.setAttribute("data-section", id);
        observer.observe(el);
      }
    });
  }

  /* ---- Events ---- */

  els.form.addEventListener("submit", addTask);
  els.loginForm.addEventListener("submit", handleAuthSubmit);
  els.tabLogin.addEventListener("click", function () {
    switchAuthMode("login");
  });
  els.tabRegister.addEventListener("click", function () {
    switchAuthMode("register");
  });
  els.forgotBtn.addEventListener("click", showResetForm);
  els.backToLoginBtn.addEventListener("click", hideResetForm);
  els.resetForm.addEventListener("submit", handleResetSubmit);
  els.profileBtn.addEventListener("click", openSettings);
  els.sideSettings.addEventListener("click", openSettings);
  els.sideLogout.addEventListener("click", logout);
  els.sideButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      scrollToSection(btn.getAttribute("data-go"));
    });
  });
  els.quoteRefresh.addEventListener("click", renderQuote);
  els.notifBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    toggleNotifPanel();
  });
  document.addEventListener("click", function (event) {
    if (!els.notifWrap.contains(event.target)) closeNotifPanel();
  });
  els.calPrev.addEventListener("click", function () {
    changeMonth(-1);
  });
  els.calNext.addEventListener("click", function () {
    changeMonth(1);
  });
  els.closeSettings.addEventListener("click", closeSettings);
  els.settingsModal.addEventListener("click", function (event) {
    if (event.target === els.settingsModal) closeSettings();
  });
  els.settingsTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      showSettingsTab(btn.getAttribute("data-settings-tab"));
    });
  });
  els.themeSelect.addEventListener("change", function () {
    prefs.theme = els.themeSelect.value;
    savePrefs();
    applyTheme();
  });
  els.soundToggle.addEventListener("change", function () {
    prefs.sound = els.soundToggle.checked;
    savePrefs();
    els.soundOptions.classList.toggle("hidden", !prefs.sound);
    if (prefs.sound) playAddSound();
  });
  els.soundTheme.addEventListener("change", function () {
    prefs.soundTheme = els.soundTheme.value;
    savePrefs();
    playAddSound();
  });
  els.volumeSlider.addEventListener("input", function () {
    prefs.volume = Number(els.volumeSlider.value) / 100;
    els.volumeValue.textContent = Math.round(prefs.volume * 100) + "%";
    savePrefs();
  });
  els.langSelect.addEventListener("change", function () {
    prefs.lang = els.langSelect.value;
    savePrefs();
    applyLanguage();
  });
  els.cpForm.addEventListener("submit", handleChangePassword);
  els.search.addEventListener("input", function () {
    state.search = els.search.value.trim();
    render();
  });
  els.filterStatus.addEventListener("change", function () {
    state.status = els.filterStatus.value;
    render();
  });
  els.filterPriority.addEventListener("change", function () {
    state.priority = els.filterPriority.value;
    render();
  });
  els.filterCategory.addEventListener("change", function () {
    state.category = els.filterCategory.value;
    render();
  });
  els.sort.addEventListener("change", function () {
    state.sort = els.sort.value;
    render();
  });
  els.editForm.addEventListener("submit", handleEditSubmit);
  els.cancelEdit.addEventListener("click", closeEditModal);
  els.confirmOk.addEventListener("click", handleConfirmOk);
  els.confirmCancel.addEventListener("click", closeConfirmDelete);
  els.confirmModal.addEventListener("click", function (event) {
    if (event.target === els.confirmModal) closeConfirmDelete();
  });
  els.modal.addEventListener("click", function (event) {
    if (event.target === els.modal) closeEditModal();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (!els.confirmModal.classList.contains("hidden")) closeConfirmDelete();
    else if (!els.modal.classList.contains("hidden")) closeEditModal();
    else if (!els.settingsModal.classList.contains("hidden")) closeSettings();
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
    if (prefs.theme === "system") applyTheme();
  });
  setInterval(renderQuote, 15000);

  /* ---- Init ---- */

  applyTheme();
  applyLanguage();
  initScrollSpy();

  const session = localStorage.getItem(SESSION_KEY);
  if (session && loadUsers()[session]) {
    setAuthenticated(session);
  } else {
    logout();
  }
})();
