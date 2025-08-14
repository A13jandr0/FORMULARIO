/**
 * Servicio para gestión de solicitudes
 */
class SolicitudService {
    constructor() {
        this.apiClient = apiClient;
    }

    /**
     * Obtener todas las solicitudes
     */
    async getAll() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.SOLICITUDES);
        } catch (error) {
            console.error('Error obteniendo solicitudes:', error);
            throw error;
        }
    }

    /**
     * Obtener solicitud por ID
     */
    async getById(id) {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.SOLICITUDES_BY_ID(id));
        } catch (error) {
            console.error('Error obteniendo solicitud:', error);
            throw error;
        }
    }

    /**
     * Crear nueva solicitud
     */
    async create(solicitudData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.SOLICITUDES, solicitudData);
        } catch (error) {
            console.error('Error creando solicitud:', error);
            throw error;
        }
    }

    /**
     * Actualizar solicitud
     */
    async update(id, solicitudData) {
        try {
            return await this.apiClient.put(CONFIG.ENDPOINTS.SOLICITUDES_BY_ID(id), solicitudData);
        } catch (error) {
            console.error('Error actualizando solicitud:', error);
            throw error;
        }
    }

    /**
     * Eliminar solicitud
     */
    async delete(id) {
        try {
            return await this.apiClient.delete(CONFIG.ENDPOINTS.SOLICITUDES_BY_ID(id));
        } catch (error) {
            console.error('Error eliminando solicitud:', error);
            throw error;
        }
    }

    /**
     * Aprobar solicitud
     */
    async aprobar(id, observaciones = '') {
        try {
            return await this.update(id, {
                estado: CONFIG.ESTADOS_SOLICITUD.APROBADA,
                observaciones
            });
        } catch (error) {
            console.error('Error aprobando solicitud:', error);
            throw error;
        }
    }

    /**
     * Rechazar solicitud
     */
    async rechazar(id, observaciones = '') {
        try {
            return await this.update(id, {
                estado: CONFIG.ESTADOS_SOLICITUD.RECHAZADA,
                observaciones
            });
        } catch (error) {
            console.error('Error rechazando solicitud:', error);
            throw error;
        }
    }

    /**
     * Obtener solicitudes por brigada
     */
    async getByBrigada(brigadaId) {
        try {
            const solicitudes = await this.getAll();
            return solicitudes.filter(s => s.brigada_id === brigadaId);
        } catch (error) {
            console.error('Error obteniendo solicitudes por brigada:', error);
            throw error;
        }
    }

    /**
     * Obtener solicitudes pendientes
     */
    async getPendientes() {
        try {
            const solicitudes = await this.getAll();
            return solicitudes.filter(s => s.estado === CONFIG.ESTADOS_SOLICITUD.PENDIENTE);
        } catch (error) {
            console.error('Error obteniendo solicitudes pendientes:', error);
            throw error;
        }
    }

    // DETALLE SOLICITUD

    /**
     * Obtener todos los detalles de solicitud
     */
    async getAllDetalles() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.DETALLE_SOLICITUD);
        } catch (error) {
            console.error('Error obteniendo detalles de solicitud:', error);
            throw error;
        }
    }

    /**
     * Obtener detalle de solicitud por ID
     */
    async getDetalleById(id) {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.DETALLE_SOLICITUD_BY_ID(id));
        } catch (error) {
            console.error('Error obteniendo detalle de solicitud:', error);
            throw error;
        }
    }

    /**
     * Crear detalle de solicitud
     */
    async createDetalle(detalleData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.DETALLE_SOLICITUD, detalleData);
        } catch (error) {
            console.error('Error creando detalle de solicitud:', error);
            throw error;
        }
    }

    /**
     * Obtener detalles por solicitud ID
     */
    async getDetallesBySolicitud(solicitudId) {
        try {
            const detalles = await this.getAllDetalles();
            return detalles.filter(d => d.solicitud_id === solicitudId);
        } catch (error) {
            console.error('Error obteniendo detalles por solicitud:', error);
            throw error;
        }
    }

    /**
     * Crear solicitud completa con detalles
     */
    async createSolicitudCompleta(solicitudData, detallesData) {
        try {
            // Crear la solicitud principal
            const solicitud = await this.create(solicitudData);
            
            // Crear los detalles
            const detallesPromises = detallesData.map(detalle => 
                this.createDetalle({
                    ...detalle,
                    solicitud_id: solicitud.solicitud_id
                })
            );
            
            const detalles = await Promise.all(detallesPromises);
            
            return {
                solicitud,
                detalles
            };
        } catch (error) {
            console.error('Error creando solicitud completa:', error);
            throw error;
        }
    }
}

// Crear instancia global
const solicitudService = new SolicitudService();

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SolicitudService;
} else {
    window.SolicitudService = SolicitudService;
    window.solicitudService = solicitudService;
}