/**
 * Servicio de autenticación
 */
class AuthService {
    constructor() {
        this.apiClient = apiClient;
    }

    /**
     * Iniciar sesión
     */
    async login(credentials) {
        try {
            const response = await this.apiClient.post(CONFIG.ENDPOINTS.LOGIN, credentials);
            
            if (response.token) {
                this.saveAuthData(response);
                return response;
            } else {
                throw new Error('No se recibió token de autenticación');
            }
        } catch (error) {
            console.error('Login error:', error);
            throw new Error(CONFIG.MESSAGES.ERROR.LOGIN);
        }
    }

    /**
     * Registrar usuario
     */
    async register(userData) {
        try {
            const response = await this.apiClient.post(CONFIG.ENDPOINTS.REGISTER, userData);
            return response;
        } catch (error) {
            console.error('Register error:', error);
            throw new Error(error.message || CONFIG.MESSAGES.ERROR.REGISTER);
        }
    }

    /**
     * Cerrar sesión
     */
    async logout() {
        try {
            await this.apiClient.post(CONFIG.ENDPOINTS.LOGOUT);
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            this.clearAuthData();
            this.redirectToLogin();
        }
    }

    /**
     * Guardar datos de autenticación
     */
    saveAuthData(authData) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.TOKEN, authData.token);
        localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(authData.user));
        localStorage.setItem(CONFIG.STORAGE_KEYS.ROLE, authData.user.rol_id.toString());
    }

    /**
     * Limpiar datos de autenticación
     */
    clearAuthData() {
        localStorage.removeItem(CONFIG.STORAGE_KEYS.TOKEN);
        localStorage.removeItem(CONFIG.STORAGE_KEYS.USER);
        localStorage.removeItem(CONFIG.STORAGE_KEYS.ROLE);
    }

    /**
     * Verificar si el usuario está autenticado
     */
    isAuthenticated() {
        const token = localStorage.getItem(CONFIG.STORAGE_KEYS.TOKEN);
        return token !== null && token !== '';
    }

    /**
     * Obtener usuario actual
     */
    getCurrentUser() {
        const userStr = localStorage.getItem(CONFIG.STORAGE_KEYS.USER);
        return userStr ? JSON.parse(userStr) : null;
    }

    /**
     * Obtener rol del usuario actual
     */
    getCurrentUserRole() {
        const role = localStorage.getItem(CONFIG.STORAGE_KEYS.ROLE);
        return role ? parseInt(role) : null;
    }

    /**
     * Verificar si el usuario es admin
     */
    isAdmin() {
        return this.getCurrentUserRole() === CONFIG.ROLES.ADMIN;
    }

    /**
     * Verificar si el usuario es brigada
     */
    isBrigada() {
        return this.getCurrentUserRole() === CONFIG.ROLES.BRIGADA;
    }

    /**
     * Redirigir al login
     */
    redirectToLogin() {
        window.location.href = 'index.html';
    }

    /**
     * Redirigir según rol
     */
    redirectByRole() {
        if (this.isAdmin()) {
            window.location.href = 'admin.html';
        } else if (this.isBrigada()) {
            window.location.href = 'brigada.html';
        } else {
            this.redirectToLogin();
        }
    }

    /**
     * Verificar autorización para página
     */
    checkPageAuth(requiredRole = null) {
        if (!this.isAuthenticated()) {
            this.redirectToLogin();
            return false;
        }

        if (requiredRole && this.getCurrentUserRole() !== requiredRole) {
            alert('No tienes permisos para acceder a esta página');
            this.redirectByRole();
            return false;
        }

        return true;
    }
}

// Crear instancia global
const authService = new AuthService();

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthService;
} else {
    window.AuthService = AuthService;
    window.authService = authService;
}