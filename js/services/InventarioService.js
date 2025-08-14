/**
 * Servicio para gestión de inventario
 */
class InventarioService {
    constructor() {
        this.apiClient = apiClient;
    }

    /**
     * Obtener todo el inventario
     */
    async getAll() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.INVENTARIO);
        } catch (error) {
            console.error('Error obteniendo inventario:', error);
            throw error;
        }
    }

    /**
     * Obtener inventario por ID
     */
    async getById(id) {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.INVENTARIO_BY_ID(id));
        } catch (error) {
            console.error('Error obteniendo item de inventario:', error);
            throw error;
        }
    }

    /**
     * Crear item de inventario
     */
    async create(inventarioData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.INVENTARIO, inventarioData);
        } catch (error) {
            console.error('Error creando item de inventario:', error);
            throw error;
        }
    }

    /**
     * Actualizar item de inventario
     */
    async update(id, inventarioData) {
        try {
            return await this.apiClient.put(CONFIG.ENDPOINTS.INVENTARIO_BY_ID(id), inventarioData);
        } catch (error) {
            console.error('Error actualizando item de inventario:', error);
            throw error;
        }
    }

    /**
     * Eliminar item de inventario
     */
    async delete(id) {
        try {
            return await this.apiClient.delete(CONFIG.ENDPOINTS.INVENTARIO_BY_ID(id));
        } catch (error) {
            console.error('Error eliminando item de inventario:', error);
            throw error;
        }
    }

    /**
     * Obtener inventario por brigada
     */
    async getByBrigada(brigadaId) {
        try {
            const inventario = await this.getAll();
            return inventario.filter(item => item.brigada_id === brigadaId);
        } catch (error) {
            console.error('Error obteniendo inventario por brigada:', error);
            throw error;
        }
    }

    /**
     * Obtener objetos disponibles
     */
    async getObjetos() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.OBJETOS);
        } catch (error) {
            console.error('Error obteniendo objetos:', error);
            throw error;
        }
    }

    /**
     * Crear objeto
     */
    async createObjeto(objetoData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.OBJETOS, objetoData);
        } catch (error) {
            console.error('Error creando objeto:', error);
            throw error;
        }
    }

    /**
     * Obtener categorías disponibles
     */
    async getCategorias() {
        try {
            return await this.apiClient.get(CONFIG.ENDPOINTS.CATEGORIAS);
        } catch (error) {
            console.error('Error obteniendo categorías:', error);
            throw error;
        }
    }

    /**
     * Crear categoría
     */
    async createCategoria(categoriaData) {
        try {
            return await this.apiClient.post(CONFIG.ENDPOINTS.CATEGORIAS, categoriaData);
        } catch (error) {
            console.error('Error creando categoría:', error);
            throw error;
        }
    }

    /**
     * Obtener items prioritarios
     */
    async getItemsPrioritarios(brigadaId = null) {
        try {
            let inventario;
            if (brigadaId) {
                inventario = await this.getByBrigada(brigadaId);
            } else {
                inventario = await this.getAll();
            }
            return inventario.filter(item => item.es_prioritario);
        } catch (error) {
            console.error('Error obteniendo items prioritarios:', error);
            throw error;
        }
    }

    /**
     * Obtener items con stock bajo
     */
    async getItemsStockBajo(brigadaId = null, umbral = 5) {
        try {
            let inventario;
            if (brigadaId) {
                inventario = await this.getByBrigada(brigadaId);
            } else {
                inventario = await this.getAll();
            }
            return inventario.filter(item => item.cantidad <= umbral);
        } catch (error) {
            console.error('Error obteniendo items con stock bajo:', error);
            throw error;
        }
    }

    /**
     * Actualizar cantidad de un item
     */
    async actualizarCantidad(id, nuevaCantidad) {
        try {
            const item = await this.getById(id);
            return await this.update(id, {
                ...item,
                cantidad: nuevaCantidad
            });
        } catch (error) {
            console.error('Error actualizando cantidad:', error);
            throw error;
        }
    }

    /**
     * Marcar/desmarcar como prioritario
     */
    async togglePrioritario(id) {
        try {
            const item = await this.getById(id);
            return await this.update(id, {
                ...item,
                es_prioritario: !item.es_prioritario
            });
        } catch (error) {
            console.error('Error cambiando prioridad:', error);
            throw error;
        }
    }
}

// Crear instancia global
const inventarioService = new InventarioService();

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InventarioService;
} else {
    window.InventarioService = InventarioService;
    window.inventarioService = inventarioService;
}