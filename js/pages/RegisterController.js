/**
 * Controlador para la página de registro
 */
class RegisterController {
    constructor() {
        this.authService = authService;
        this.init();
    }

    /**
     * Inicializar controlador
     */
    init() {
        // Verificar si ya está autenticado
        if (this.authService.isAuthenticated()) {
            this.authService.redirectByRole();
            return;
        }

        this.bindEvents();
        this.setupForm();
        this.loadRoles();
    }

    /**
     * Configurar formulario
     */
    setupForm() {
        const form = document.getElementById('register-form');
        if (form) {
            form.addEventListener('submit', this.handleRegister.bind(this));
        }
    }

    /**
     * Vincular eventos
     */
    bindEvents() {
        // Botón de volver al login
        const loginBtn = document.getElementById('login-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }

        // Validación en tiempo real
        const passwordInput = document.getElementById('contrasena');
        const confirmPasswordInput = document.getElementById('confirmar_contrasena');
        
        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', this.validatePasswordMatch.bind(this));
        }
    }

    /**
     * Cargar roles disponibles
     */
    async loadRoles() {
        try {
            const roles = await apiClient.get(CONFIG.ENDPOINTS.ROLES);
            this.populateRoleSelect(roles);
        } catch (error) {
            console.error('Error cargando roles:', error);
            // Roles por defecto si no se pueden cargar
            this.populateRoleSelect([
                { rol_id: 1, nombre_rol: 'Admin' },
                { rol_id: 2, nombre_rol: 'Brigada' }
            ]);
        }
    }

    /**
     * Poblar select de roles
     */
    populateRoleSelect(roles) {
        const select = document.getElementById('rol_id');
        if (!select) return;

        select.innerHTML = '<option value="">Seleccionar rol</option>';
        
        roles.forEach(role => {
            const option = document.createElement('option');
            option.value = role.rol_id;
            option.textContent = role.nombre_rol;
            select.appendChild(option);
        });
    }

    /**
     * Validar coincidencia de contraseñas
     */
    validatePasswordMatch() {
        const passwordInput = document.getElementById('contrasena');
        const confirmPasswordInput = document.getElementById('confirmar_contrasena');
        const matchIndicator = document.getElementById('password-match-indicator');

        if (!passwordInput || !confirmPasswordInput) return;

        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        if (confirmPassword && password !== confirmPassword) {
            confirmPasswordInput.classList.add('error');
            if (matchIndicator) {
                matchIndicator.textContent = 'Las contraseñas no coinciden';
                matchIndicator.className = 'password-match error';
            }
        } else {
            confirmPasswordInput.classList.remove('error');
            if (matchIndicator) {
                if (confirmPassword && password === confirmPassword) {
                    matchIndicator.textContent = 'Las contraseñas coinciden';
                    matchIndicator.className = 'password-match success';
                } else {
                    matchIndicator.textContent = '';
                    matchIndicator.className = 'password-match';
                }
            }
        }
    }

    /**
     * Manejar submit del formulario de registro
     */
    async handleRegister(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        
        try {
            // Deshabilitar botón
            this.setButtonLoading(submitBtn, true);
            
            // Limpiar errores anteriores
            Validator.clearErrors();
            
            // Obtener datos del formulario
            const formData = new FormData(form);
            const userData = {
                nombre_usuario: formData.get('nombre_usuario'),
                contrasena: formData.get('contrasena'),
                confirmar_contrasena: formData.get('confirmar_contrasena'),
                rol_id: parseInt(formData.get('rol_id'))
            };
            
            // Validar formulario
            const validation = Validator.validateRegisterForm(userData);
            if (!validation.isValid) {
                Validator.displayErrors(validation.errors);
                return;
            }
            
            // Remover campo de confirmación antes de enviar
            delete userData.confirmar_contrasena;
            
            // Realizar registro
            const response = await this.authService.register(userData);
            
            // Mostrar mensaje de éxito
            this.showMessage(CONFIG.MESSAGES.SUCCESS.REGISTER, 'success');
            
            // Limpiar formulario
            form.reset();
            
            // Redirigir al login después de un momento
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
            
        } catch (error) {
            console.error('Error en registro:', error);
            Validator.displayErrors([error.message]);
        } finally {
            this.setButtonLoading(submitBtn, false);
        }
    }

    /**
     * Configurar estado de carga del botón
     */
    setButtonLoading(button, isLoading) {
        if (!button) return;
        
        if (isLoading) {
            button.disabled = true;
            button.textContent = 'Registrando...';
            button.classList.add('loading');
        } else {
            button.disabled = false;
            button.textContent = 'Registrarse';
            button.classList.remove('loading');
        }
    }

    /**
     * Mostrar mensaje temporal
     */
    showMessage(message, type = 'info') {
        const messageContainer = document.getElementById('message-container') || this.createMessageContainer();
        
        messageContainer.textContent = message;
        messageContainer.className = `message ${type}`;
        messageContainer.style.display = 'block';
        
        setTimeout(() => {
            messageContainer.style.display = 'none';
        }, 5000);
    }

    /**
     * Crear contenedor de mensajes si no existe
     */
    createMessageContainer() {
        const container = document.createElement('div');
        container.id = 'message-container';
        container.className = 'message';
        container.style.display = 'none';
        
        const form = document.getElementById('register-form');
        if (form) {
            form.parentNode.insertBefore(container, form);
        }
        
        return container;
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new RegisterController();
});

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RegisterController;
} else {
    window.RegisterController = RegisterController;
}