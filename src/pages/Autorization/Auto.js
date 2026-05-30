import { useState } from 'react';
import './auto.css';
import logo from '../../assets/images/logo.png';
import backImg from '../../assets/images/back.jpg';

export default function Auto({ setPage }) {
    const [showTooltip, setShowTooltip] = useState(false); /* Подсказка */
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const goToMain = () => {
        setPage('Main');
    };

    // Функция входа
    const handleLogin = () => {
        setError('');

        // Проверка на пустые поля
        if (!username || !password) {
            setError('Заполните все поля');
            return false;
        }

        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]'); /* Массив всех зарегистрированных пользователей */

        // Поиск юзера с таким логином и паролем
        const user = existingUsers.find(user =>
            user.username === username && user.password === password
        );

        if (user) {
            // Сохраняем текущего пользователя
            localStorage.setItem('currentUser', JSON.stringify({
                username: user.username,
            }));

            window.dispatchEvent(new Event('storage')); /* оповещение о входе */

            alert(`Добро пожаловать, ${username}!`);
            setPage('Main'); // Переход на Главную
        } else {
            setError('Неверный логин или пароль');
        }
    };

    // Обработка нажатия клавиши Enter
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    };

    return (
        <div className="auto-page">
            <div className="entry_div">
                <div className="entry-block1">
                    <a
                        href="#"
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                        onClick={(e) => {
                            e.preventDefault();
                            goToMain();
                        }}
                        style={{ position: 'relative', display: 'inline-block' }}
                    >
                        <img className="back_img" src={backImg} alt="Назад" />
                        {showTooltip && (
                            <div id="tooltip">
                                Нажмите, чтобы вернуться на Главную
                            </div>
                        )}
                    </a>
                </div>
                <div className="entry-block2">
                    <img className="logo_img" src={logo} alt="Логотип" />
                    <p>Вход в Kitchy</p>

                    <input
                        type="text"
                        placeholder="Введите логин"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />

                    <input
                        type="password"
                        placeholder="Введите пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />

                    {error && <div className="error-message" style={{ color: 'red', marginTop: '10px' }}>{error}</div>}

                    <button onClick={handleLogin}>Войти</button>

                    <button onClick={() => setPage('Registration')}>
                        Зарегистрироваться
                    </button>
                </div>
            </div>
        </div>
    );
}