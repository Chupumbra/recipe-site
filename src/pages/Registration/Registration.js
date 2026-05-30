import { useState } from 'react';
import './Registration.css';
import logo from '../../assets/images/logo.png';
import backImg from '../../assets/images/back.jpg';

export default function Registration({ setPage }) {
    const [showTooltip, setShowTooltip] = useState(false); /* Показ подсказки */
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    // Возвращение на страницу входа
    const goToAuto = () => {
        setPage('Auto');
    };

    const registration = () => {
        setError('');

        // Проверка на заполненность полей
        if (!username || !password || !confirmPassword) {
            setError('Заполните все поля');
            return false;
        }

        // Проверка длины пароля
        if (password.length < 6) {
            setError('Пароль должен содержать минимум 6 символов');
            return false;
        }
        // Проверка длины логина
        if (username.length < 4) {
            setError('Логин должен содержать минимум 4 символа');
            return false;
        }

        // Проверка на совпадение паролей
        if (password !== confirmPassword) {
            setError('Пароли не совпадают');
            return false;
        }

        // Проверка через localStorage
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]'); /* Массив всех зарегестрированных пользователей в браузере */
        const userExists = existingUsers.some(user => user.username === username); 

        // Проверка уникальности
        if (userExists) {
            setError('Пользователь с таким логином уже существует');
            return false;
        }

        // Создание нового пользователя
        const newUser = {
            username: username,
            password: password
        };

        existingUsers.push(newUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));

        localStorage.setItem('currentUser', JSON.stringify({
            username: username
        }));

        window.dispatchEvent(new Event('storage'));

        alert('Регистрация успешна!');
        setPage('Main');
    };

    return (
        <div className="reg-page">
            <div className="reg_div">
                <div className="reg-block1">
                    <a
                        href="#"
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                        onClick={(e) => {
                            e.preventDefault();
                            goToAuto();
                        }}
                        style={{ position: 'relative', display: 'inline-block' }}
                    >
                        <img className="back_img" src={backImg} alt="Назад" />
                        {showTooltip && (
                            <div id="tooltip">
                                Нажмите, чтобы вернуться к Авторизации
                            </div>
                        )}
                    </a>
                </div>
                <div className="reg-block2">
                    <img className="logo_img" src={logo} alt="Логотип" />
                    <p>Регистрация в Kitchy</p>

                    <input
                        type="text"
                        placeholder="Введите логин"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Введите пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Подтвердите пароль"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />

                    {error && <div className="error-message" style={{ color: 'red', marginTop: '10px' }}>{error}</div>}

                    <button onClick={registration}>
                        Зарегистрироваться
                    </button>
                </div>
            </div>
        </div>
    );
}