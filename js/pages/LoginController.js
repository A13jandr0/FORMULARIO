/**
 * Controlador para la página de login
 */
class LoginController {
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
    }

    /**
     * Configurar formulario
     */
    setupForm() {
        const form = document.getElementById('login-form');
        if (form) {
            form.addEventListener('submit', this.handleLogin.bind(this));
        }
    }

    /**
     * Vincular eventos
     */
    bindEvents() {
        // Botón de registro
        const registerBtn = document.getElementById('register-btn');
        if (registerBtn) {
            registerBtn.addEventListener('click', () => {
                window.location.href = 'register.html';
            });
        }

        // Enter en los campos
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleLogin(e);
                }
            });
        });
    }

    /**
     * Manejar submit del formulario de login
     */
    async handleLogin(e) {
        e.preventDefault();
        
        const form = e.target.closest('form') || document.getElementById('login-form');
        const submitBtn = form.querySelector('button[type="submit"]');
        
        try {
            // Deshabilitar botón
            this.setButtonLoading(submitBtn, true);
            
            // Limpiar errores anteriores
            Validator.clearErrors();
            
            // Obtener datos del formulario
            const formData = new FormData(form);
            const credentials = {
                nombre_usuario: formData.get('nombre_usuario'),
                contrasena: formData.get('contrasena')
            };
            
            // Validar formulario
            const validation = Validator.validateLoginForm(credentials);
            if (!validation.isValid) {
                Validator.displayErrors(validation.errors);
                return;
            }
            
            // Realizar login
            const response = await this.authService.login(credentials);
            
            // Mostrar mensaje de éxito
            this.showMessage(CONFIG.MESSAGES.SUCCESS.LOGIN, 'success');
            
            // Redirigir según rol
            setTimeout(() => {
                this.authService.redirectByRole();
            }, 1000);
            
        } catch (error) {
            console.error('Error en login:', error);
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
            button.textContent = 'Iniciando sesión...';
            button.classList.add('loading');
        } else {
            button.disabled = false;
            button.textContent = 'Iniciar Sesión';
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
        }, 3000);
    }

    /**
     * Crear contenedor de mensajes si no existe
     */
    createMessageContainer() {
        const container = document.createElement('div');
        container.id = 'message-container';
        container.className = 'message';
        container.style.display = 'none';
        
        const form = document.getElementById('login-form');
        if (form) {
            form.parentNode.insertBefore(container, form);
        }
        
        return container;
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new LoginController();
});

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LoginController;
} else {
    window.LoginController = LoginController;
}