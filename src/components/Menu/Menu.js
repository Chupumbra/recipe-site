import './Menu.css';
import logo from '../../assets/images/logo.png';
import { useState, useEffect } from 'react';

export default function Menu({ setPage }) {
    const [modalVisible, setModalVisible] = useState(false); /* Показ информационного окна */
    const [username, setUsername] = useState(null);
    const [possibility, setPossibility] = useState(false); /* Разрешение на пользование Помощником */

    // Проверка на авторизацию пользователя
    const updateUserState = () => {
        const currentUser = localStorage.getItem('currentUser'); /* Чтение данных о текущем пользователе */
        if (currentUser) {
            const user = JSON.parse(currentUser);
            setPossibility(true);
            setUsername(user.username);
        } else {
            setPossibility(false);
            setUsername(null);
        }
    };
    // Проверка события storage
    useEffect(() => {
        
        window.addEventListener('storage', updateUserState);
       
        return () => {
            window.removeEventListener('storage', updateUserState);
        };

    }, []);

    // Открытие информационного окна
    const openModal = () => {
        setModalVisible(true);
    };

    // Закрытие информационного окна
    const closeModal = () => {
        setModalVisible(false);
    };

    // Выход
    const handleLogout = () => {
        localStorage.removeItem('currentUser'); /* Удаление данных о текущем пользователе */
        setUsername(null);
        setPossibility(false);
        setPage('Main'); 
    };

    const goToAssistant = () => {
        if (possibility) {
            setPage('Assistant');
        } else {
            openModal(); 
        }
    };


    return (
        <>
            <div className='menu'>
                <img src={logo} alt="Logo" className='logo' />
                <div className='centreMenu'>
                    <button onClick={() => setPage('Main')}>Главная</button>
                    <button onClick={goToAssistant}>Помощник</button>
                    <button onClick={() => setPage('Recipes')}>Рецепты</button>
                </div>

                {/* Если пользователь вошел, отображается его имя */}
                {username ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: '#FDA100', fontSize: '16px' }}>
                             {username}
                        </span>
                        <button onClick={handleLogout}>
                            Выйти
                        </button>
                    </div>
                ) : ( /* Иначе - кнопка "Войти" */
                    <button onClick={openModal}>Войти</button>
                )}
            </div>

            {modalVisible && (
                <div
                    id="myModal"
                    className="modal"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(0,0,0,0.7)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    onClick={(e) => {
                        if (e.target.id === 'myModal') closeModal();
                    }}
                >
                    <div className="modal-content">
                        <span className="close" onClick={closeModal}>
                            &times;
                        </span>
                        <h1 style={{ fontFamily: 'Rubik, sans-serif' }}>Авторизация</h1>
                        <p style={{ fontFamily: 'Rubik, sans-serif' }}>
                            Только авторизованные пользователи могут пользоваться Помощником.
                        </p>
                        <button
                            id="closeModalb"
                            onClick={() => {
                                closeModal();
                                setPage('Auto');
                            }}
                        >
                            Продолжить
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}