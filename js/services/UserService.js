/**
 * Servicio para gestión de usuarios
 */
class UserService {
    constructor() {
        this.apiClient = apiClient;
    }

    /**
     * Obtener todos los usuarios
     */
    async getAll() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.USUARIOS);
        } catch (error) {
            console.error('Error obteniendo usuarios:', error);
            throw error;
        }
    }

    /**
     * Obtener usuario por ID
     */
    async getById(id) {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.USUARIOS_BY_ID(id));
        } catch (error) {
            console.error('Error obteniendo usuario:', error);
            throw error;
        }
    }

    /**
     * Crear nuevo usuario
     */
    async create(userData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.USUARIOS, userData);
        } catch (error) {
            console.error('Error creando usuario:', error);
            throw error;
        }
    }

    /**
     * Actualizar usuario
     */
    async update(id, userData) {
        try {
            return await this.apiClient.put(CONFIG.ENDPOINTS.USUARIOS_BY_ID(id), userData);
        } catch (error) {
            console.error('Error actualizando usuario:', error);
            throw error;
        }
    }

    /**
     * Eliminar usuario
     */
    async delete(id) {
        try {
            return await this.apiClient.delete(CONFIG.ENDPOINTS.USUARIOS_BY_ID(id));
        } catch (error) {
            console.error('Error eliminando usuario:', error);
            throw error;
        }
    }

    /**
     * Obtener todos los roles
     */
    async getRoles() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.ROLES);
        } catch (error) {
            console.error('Error obteniendo roles:', error);
            throw error;
        }
    }

    /**
     * Crear nuevo rol
     */
    async createRole(roleData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.ROLES, roleData);
        } catch (error) {
            console.error('Error creando rol:', error);
            throw error;
        }
    }
}

// Crear instancia global
const userService = new UserService();

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UserService;
} else {
    window.UserService = UserService;
    window.userService = userService;
}