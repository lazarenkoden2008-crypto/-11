import React, { useState } from 'react';

const RegistrationModal = () => {
  // Состояние для открытия/закрытия модального окна
  const [isOpen, setIsOpen] = useState(false);

  // Состояние для полей формы
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  // Состояние для хранения текста ошибок
  const [errors, setErrors] = useState({});
  
  // Состояния для процесса отправки
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Универсальный обработчик изменения полей
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Сбрасываем ошибку поля при начале ввода
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Функция валидации на клиенте
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.username.trim() || formData.username.trim().length <= 2) {
      newErrors.username = 'Имя должно содержать более 2 символов.';
    }

    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Введите корректный адрес электронной почты.';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true, если ошибок нет
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Имитация отправки данных на сервер (на 10 баллов)
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      
      // Сброс формы после успешной отправки
      setFormData({ username: '', email: '', password: '' });
      
      // Закрываем окно успеха через 2.5 секунды
      setTimeout(() => {
        setIsSuccess(false);
        setIsOpen(false);
      }, 2500);

    }, 2000); // 2 секунды задержки сервера
  };

  return (
    <div className="container mt-5 text-center">
      {/* Кнопка вызова модального окна */}
      <button className="btn btn-primary btn-lg" onClick={() => setIsOpen(true)}>
        Зарегистрироваться
      </button>

      {/* Модальное окно (Задний фон и контейнер) */}
      {isOpen && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content shadow-lg border-0">
              
              <div className="modal-header bg-light">
                <h5 className="modal-title fw-bold">Регистрация нового пользователя</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  disabled={isLoading} 
                  onClick={() => setIsOpen(false)}
                ></button>
              </div>

              <div className="modal-body text-start position-relative">
                {/* Анимация успеха */}
                {isSuccess ? (
                  <div className="text-center py-4 animate__animated animate__fadeIn">
                    <div className="text-success mb-3" style={{ fontSize: '3.5rem' }}>✓</div>
                    <h4 className="text-success fw-bold">Успешно!</h4>
                    <p className="text-muted">Вы успешно зарегистрированы в системе.</p>
                  </div>
                ) : (
                  /* Форма регистрации */
                  <form onSubmit={handleSubmit} noValidate>
                    
                    {/* Поле: Имя */}
                    <div className="mb-3">
                      <label htmlFor="username" className="form-label fw-semibold">Имя пользователя</label>
                      <input
                        type="text"
                        className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        disabled={isLoading}
                        placeholder="Иван"
                      />
                      {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                    </div>

                    {/* Поле: Email */}
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label fw-semibold">Email адрес</label>
                      <input
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={isLoading}
                        placeholder="example@mail.com"
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    {/* Поле: Пароль */}
                    <div className="mb-4">
                      <label htmlFor="password" className="form-label fw-semibold">Пароль</label>
                      <input
                        type="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={isLoading}
                        placeholder="••••••••"
                      />
                      {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>

                    {/* Кнопки управления */}
                    <div className="modal-footer px-0 pb-0 border-0 d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-secondary flex-grow-1"
                        disabled={isLoading}
                        onClick={() => setIsOpen(false)}
                      >
                        Отмена
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary flex-grow-1 d-flex align-items-center justify-content-center"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Отправка...
                          </>
                        ) : (
                          'Создать аккаунт'
                        )}
                      </button>
                    </div>

                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegistrationModal;