/**
 * Utilidad para validaciones de formularios
 */
class Validator {
    /**
     * Validar email
     */
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validar contraseña
     */
    static isValidPassword(password) {
        return password && password.length >= 6;
    }

    /**
     * Validar que el campo no esté vacío
     */
    static isNotEmpty(value) {
        return value && value.trim().length > 0;
    }

    /**
     * Validar número de teléfono
     */
    static isValidPhone(phone) {
        const phoneRegex = /^[0-9+\-\s()]{8,15}$/;
        return phoneRegex.test(phone);
    }

    /**
     * Validar que sea un número positivo
     */
    static isPositiveNumber(value) {
        const num = parseInt(value);
        return !isNaN(num) && num > 0;
    }

    /**
     * Validar formulario de login
     */
    static validateLoginForm(formData) {
        const errors = [];

        if (!this.isNotEmpty(formData.nombre_usuario)) {
            errors.push('El nombre de usuario es requerido');
        }

        if (!this.isNotEmpty(formData.contrasena)) {
            errors.push('La contraseña es requerida');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Validar formulario de registro
     */
    static validateRegisterForm(formData) {
        const errors = [];

        if (!this.isNotEmpty(formData.nombre_usuario)) {
            errors.push('El nombre de usuario es requerido');
        }

        if (!this.isValidPassword(formData.contrasena)) {
            errors.push('La contraseña debe tener al menos 6 caracteres');
        }

        if (formData.contrasena !== formData.confirmar_contrasena) {
            errors.push('Las contraseñas no coinciden');
        }

        if (!formData.rol_id) {
            errors.push('Debe seleccionar un rol');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Validar formulario de brigada
     */
    static validateBrigadaForm(formData) {
        const errors = [];

        if (!this.isNotEmpty(formData.nombre)) {
            errors.push('El nombre de la brigada es requerido');
        }

        if (formData.cant_bomberos && !this.isPositiveNumber(formData.cant_bomberos)) {
            errors.push('La cantidad de bomberos debe ser un número positivo');
        }

        if (formData.contacto_comandante && !this.isValidPhone(formData.contacto_comandante)) {
            errors.push('El contacto del comandante debe ser un teléfono válido');
        }

        if (formData.contacto_logistica && !this.isValidPhone(formData.contacto_logistica)) {
            errors.push('El contacto de logística debe ser un teléfono válido');
        }

        if (formData.numero_emergencia && !this.isValidPhone(formData.numero_emergencia)) {
            errors.push('El número de emergencia debe ser un teléfono válido');
        }

        if (formData.email && !this.isValidEmail(formData.email)) {
            errors.push('El email debe tener un formato válido');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Validar formulario de inventario
     */
    static validateInventarioForm(formData) {
        const errors = [];

        if (!formData.objeto_id) {
            errors.push('Debe seleccionar un objeto');
        }

        if (!this.isPositiveNumber(formData.cantidad)) {
            errors.push('La cantidad debe ser un número positivo');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Validar formulario de solicitud
     */
    static validateSolicitudForm(formData) {
        const errors = [];

        if (!formData.items || formData.items.length === 0) {
            errors.push('Debe agregar al menos un item a la solicitud');
        }

        if (formData.items) {
            formData.items.forEach((item, index) => {
                if (!item.objeto_id) {
                    errors.push(`Item ${index + 1}: Debe seleccionar un objeto`);
                }
                if (!this.isPositiveNumber(item.cantidad)) {
                    errors.push(`Item ${index + 1}: La cantidad debe ser un número positivo`);
                }
            });
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Mostrar errores en el DOM
     */
    static displayErrors(errors, containerId = 'error-container') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';

        if (errors.length > 0) {
            const errorList = document.createElement('ul');
            errorList.className = 'error-list';

            errors.forEach(error => {
                const errorItem = document.createElement('li');
                errorItem.textContent = error;
                errorItem.className = 'error-item';
                errorList.appendChild(errorItem);
            });

            container.appendChild(errorList);
            container.style.display = 'block';
        } else {
            container.style.display = 'none';
        }
    }

    /**
     * Limpiar errores
     */
    static clearErrors(containerId = 'error-container') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = '';
            container.style.display = 'none';
        }
    }
}

// Exportar
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Validator;
} else {
    window.Validator = Validator;
}