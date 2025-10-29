// Máscaras para os campos do formulário
document.addEventListener('DOMContentLoaded', function() {
    // Máscara para CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 3 && value.length <= 6) {
                value = value.replace(/(\d{3})(\d+)/, '$1.$2');
            } else if (value.length > 6 && value.length <= 9) {
                value = value.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
            } else if (value.length > 9) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d+)/, '$1.$2.$3-$4');
            }
            e.target.value = value;
        });
    }

    // Máscara para telefone
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 2 && value.length <= 6) {
                value = value.replace(/(\d{2})(\d+)/, '($1) $2');
            } else if (value.length > 6 && value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
            } else if (value.length > 10) {
                value = value.replace(/(\d{2})(\d{5})(\d+)/, '($1) $2-$3');
            }
            e.target.value = value;
        });
    }

    // Máscara para CEP
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 5) {
                value = value.replace(/(\d{5})(\d+)/, '$1-$2');
            }
            e.target.value = value;
        });
    }

    // Controle de campos condicionais para voluntário/doador
    const tipoCadastroRadios = document.querySelectorAll('input[name="tipo-cadastro"]');
    const voluntarioFields = document.getElementById('voluntario-fields');
    const doadorFields = document.getElementById('doador-fields');

    tipoCadastroRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'voluntario') {
                voluntarioFields.style.display = 'block';
                doadorFields.style.display = 'none';
            } else if (this.value === 'doador') {
                voluntarioFields.style.display = 'none';
                doadorFields.style.display = 'block';
            } else if (this.value === 'ambos') {
                voluntarioFields.style.display = 'block';
                doadorFields.style.display = 'block';
            } else {
                voluntarioFields.style.display = 'none';
                doadorFields.style.display = 'none';
            }
        });
    });

    // Contador de caracteres para experiência
    const experienciaTextarea = document.getElementById('experiencia');
    const expCharsSpan = document.getElementById('exp-chars');
    
    if (experienciaTextarea && expCharsSpan) {
        experienciaTextarea.addEventListener('input', function() {
            expCharsSpan.textContent = this.value.length;
        });
    }

    // Campo "outro valor" para doação
    const valorDoacaoSelect = document.getElementById('valor-doacao');
    const outroValorGroup = document.getElementById('outro-valor-group');
    
    if (valorDoacaoSelect && outroValorGroup) {
        valorDoacaoSelect.addEventListener('change', function() {
            if (this.value === 'outro') {
                outroValorGroup.style.display = 'block';
            } else {
                outroValorGroup.style.display = 'none';
            }
        });
    }

    // Validação customizada do formulário
    const formCadastro = document.getElementById('form-cadastro');
    if (formCadastro) {
        formCadastro.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Simulação de envio bem-sucedido
                alert('Cadastro enviado com sucesso! Entraremos em contato em breve.');
                formCadastro.reset();
            }
        });
    }

    // Função de validação completa
    function validateForm() {
        let isValid = true;
        
        // Validação básica dos campos obrigatórios
        const requiredFields = formCadastro.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            const errorElement = document.getElementById(field.id + '-error');
            
            if (!field.value.trim()) {
                showError(field, 'Este campo é obrigatório', errorElement);
                isValid = false;
            } else {
                clearError(field, errorElement);
            }
            
            // Validações específicas
            if (field.type === 'email' && field.value) {
                if (!isValidEmail(field.value)) {
                    showError(field, 'Por favor, insira um e-mail válido', errorElement);
                    isValid = false;
                }
            }
            
            if (field.id === 'cpf' && field.value) {
                if (!isValidCPF(field.value)) {
                    showError(field, 'CPF inválido', errorElement);
                    isValid = false;
                }
            }
        });
        
        return isValid;
    }

    function showError(field, message, errorElement) {
        field.style.borderColor = 'var(--error-color)';
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    function clearError(field, errorElement) {
        field.style.borderColor = '';
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidCPF(cpf) {
        cpf = cpf.replace(/[^\d]+/g, '');
        if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
        
        let sum = 0;
        let remainder;
        
        for (let i = 1; i <= 9; i++) {
            sum += parseInt(cpf.substring(i-1, i)) * (11 - i);
        }
        
        remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        if (remainder !== parseInt(cpf.substring(9, 10))) return false;
        
        sum = 0;
        for (let i = 1; i <= 10; i++) {
            sum += parseInt(cpf.substring(i-1, i)) * (12 - i);
        }
        
        remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        if (remainder !== parseInt(cpf.substring(10, 11))) return false;
        
        return true;
    }
});