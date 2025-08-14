// Configuración de la aplicación
const CONFIG = {
    API_BASE_URL: 'http://192.168.0.13:3000',
    ENDPOINTS: {
        // Auth endpoints
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        
        // Usuario endpoints
        USUARIOS: '/usuarios',
        USUARIOS_BY_ID: (id) => `/usuarios/${id}`,
        
        // Brigada endpoints
        BRIGADAS: '/brigadas',
        BRIGADAS_BY_ID: (id) => `/brigadas/${id}`,
        
        // Roles endpoints
        ROLES: '/roles',
        ROLES_BY_ID: (id) => `/roles/${id}`,
        
        // Inventario endpoints
        INVENTARIO: '/inventario',
        INVENTARIO_BY_ID: (id) => `/inventario/${id}`,
        
        // Solicitudes endpoints
        SOLICITUDES: '/solicitudes',
        SOLICITUDES_BY_ID: (id) => `/solicitudes/${id}`,
        
        // Detalle solicitud endpoints
        DETALLE_SOLICITUD: '/detalle-solicitud',
        DETALLE_SOLICITUD_BY_ID: (id) => `/detalle-solicitud/${id}`,
        
        // Objetos endpoints
        OBJETOS: '/objetos',
        OBJETOS_BY_ID: (id) => `/objetos/${id}`,
        
        // Categorías endpoints
        CATEGORIAS: '/categorias',
        CATEGORIAS_BY_ID: (id) => `/categorias/${id}`
    },
    
    // Configuración de storage
    STORAGE_KEYS: {
        TOKEN: 'auth_token',
        USER: 'current_user',
        ROLE: 'user_role'
    },
    
    // Roles del sistema
    ROLES: {
        ADMIN: 1,
        BRIGADA: 2
    },
    
    // Estados de solicitudes
    ESTADOS_SOLICITUD: {
        PENDIENTE: 'pendiente',
        APROBADA: 'aprobada',
        RECHAZADA: 'rechazada'
    },
    
    // Mensajes del sistema
    MESSAGES: {
        SUCCESS: {
            LOGIN: 'Inicio de sesión exitoso',
            REGISTER: 'Registro exitoso',
            CREATE: 'Elemento creado exitosamente',
            UPDATE: 'Elemento actualizado exitosamente',
            DELETE: 'Elemento eliminado exitosamente'
        },
        ERROR: {
            LOGIN: 'Credenciales incorrectas',
            REGISTER: 'Error en el registro',
            NETWORK: 'Error de conexión',
            UNAUTHORIZED: 'No autorizado',
            NOT_FOUND: 'Elemento no encontrado',
            VALIDATION: 'Error de validación'
        }
    }
};

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}