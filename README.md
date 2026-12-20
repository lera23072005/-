<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Регистрация - Конференции.РФ</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container mt-5">
   <h3 class="text-center mb-4">Регистрация</h3>
                    <form id="registerForm">
                        <div class="mb-3">
                            <label class="form-label">Логин (латиница и цифры, от 6 симв.)</label>
                            <input type="text" class="form-control login" id="reg-login" data-testid="reg-login" 
                                   pattern="[a-zA-Z0-9]{6,}" title="Логин: минимум 6 символов (латиница и цифры)" 
                                   value="ConfUser123" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Пароль (мин. 8 символов)</label>
                            <input type="password" class="form-control password" id="reg-password" data-testid="reg-password" 
                                   minlength="8" title="Пароль должен содержать минимум 8 символов" 
                                   value="SecurePass123" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">ФИО</label>
                            <input type="text" class="form-control fullname" id="reg-fullname" data-testid="reg-fullname" 
                                   pattern="[А-Яа-яЁё\s]+" title="Только кириллица и пробелы" 
                                   value="Иванов Иван Иванович" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Телефон</label>
                            <input type="tel" class="form-control phone" id="reg-phone" data-testid="reg-phone" 
                                   pattern="8\(\d{3}\)\d{3}-\d{2}-\d{2}" title="Формат: 8(XXX)XXX-XX-XX" 
                                   placeholder="8(999)123-45-67" value="8(999)123-45-67" required>
                        </div>
                        <div class="mb-4">
                            <label class="form-label">E-mail</label>
                            <input type="email" class="form-control email" id="reg-email" data-testid="reg-email" 
                                   value="test@example.com" required>
                        </div>
                        <button type="submit" class="btn btn-primary w-100 button" data-testid="reg-submit">Создать пользователя</button>
                    </form>
                    <div class="text-center mt-4">
                        <a href="index.html">Уже зарегистрированы? Войти</a>
                    </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
