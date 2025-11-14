import React, { useState } from 'react';
import Strona from './strona.jsx';

const styles = {
    container: {
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        maxWidth: '300px',
        margin: '50px auto',
    },
    input: {
        width: '100%',
        padding: '8px',
        margin: '5px 0 15px 0',
        boxSizing: 'border-box',
    },
    button: {
        width: '100%',
        padding: '10px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginBottom: '10px',
    },
    secondaryButton: {
        width: '100%',
        padding: '10px',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    loggedInHeader: {
        textAlign: 'center',
        color: '#007bff',
    },
    error: {
        color: 'red',
        textAlign: 'center',
        marginBottom: '10px',
    },
};

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [view, setView] = useState('login');
    const [error, setError] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();

        if (username === 'user' && password === 'password') {
            setView('dashboard');
            setError('');
        } else {
            setError('Nieprawidłowy login lub hasło! (login: user, hasło: password)');
        }
    };

    const handleLogout = () => {
        setView('login');
        setUsername('');
        setPassword('');
    };

    const handleGoToStrona = () => {
        setView('strona');
    };

    const handleBackToDashboard = () => {
        setView('dashboard');
    };

    if (view === 'strona') {
        return <Strona onBack={handleBackToDashboard} />;
    }

    if (view === 'dashboard') {
        return (
            <div style={styles.container}>
                <h1 style={styles.loggedInHeader}>Zalogowany!</h1>

                <button onClick={handleLogout} style={styles.button}>
                    Wyloguj
                </button>

                <button onClick={handleGoToStrona} style={styles.secondaryButton}>
                    Zacznij przeglądać stronę
                </button>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                {error && <div style={styles.error}>{error}</div>}

                <div>
                    <label htmlFor="username">Nazwa Użytkownika:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        style={styles.input}
                        placeholder="Wpisz login"
                    />
                </div>

                <div>
                    <label htmlFor="password">Haslo:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={styles.input}
                        placeholder="Wpisz hasło"
                    />
                </div>

                <button type="submit" style={styles.button}>
                    Zaloguj się
                </button>
            </form>
        </div>
    );
};

export default LoginForm;
