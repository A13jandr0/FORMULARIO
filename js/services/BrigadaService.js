/**
 * Servicio para gestión de brigadas
 */
class BrigadaService {
    constructor() {
        this.apiClient = apiClient;
    }

    /**
     * Obtener todas las brigadas
     */
    async getAll() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.BRIGADAS);
        } catch (error) {
            console.error('Error obteniendo brigadas:', error);
            throw error;
        }
    }

    /**
     * Obtener brigada por ID
     */
    async getById(id) {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.BRIGADAS_BY_ID(id));
        } catch (error) {
            console.error('Error obteniendo brigada:', error);
            throw error;
        }
    }

    /**
     * Crear nueva brigada
     */
    async create(brigadaData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.BRIGADAS, brigadaData);
        } catch (error) {
            console.error('Error creando brigada:', error);
            throw error;
        }
    }

    /**
     * Actualizar brigada
     */
    async update(id, brigadaData) {
        try {
            return await this.apiClient.put(CONFIG.ENDPOINTS.BRIGADAS_BY_ID(id), brigadaData);
        } catch (error) {
            console.error('Error actualizando brigada:', error);
            throw error;
        }
    }

    /**
     * Eliminar brigada
     */
    async delete(id) {
        try {
            return await this.apiClient.delete(CONFIG.ENDPOINTS.BRIGADAS_BY_ID(id));
        } catch (error) {
            console.error('Error eliminando brigada:', error);
            throw error;
        }
    }

    /**
     * Obtener brigada del usuario actual
     */
    async getCurrentUserBrigada() {
        try {
            const user = authService.getCurrentUser();
            if (!user || !user.brigada_id) {
                throw new Error('Usuario no tiene brigada asignada');
            }
            return await this.getById(user.brigada_id);
        } catch (error) {
            console.error('Error obteniendo brigada del usuario:', error);
            throw error;
        }
    }
}

// Crear instancia global
const brigadaService = new BrigadaService();

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BrigadaService;
} else {
    window.BrigadaService = BrigadaService;
    window.brigadaService = brigadaService;
}