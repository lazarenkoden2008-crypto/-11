import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Подключение CSS стилей Bootstrap (ОБЯЗАТЕЛЬНО для работы лабораторной)
import 'bootstrap/dist/css/bootstrap.min.css'

// Опционально: можно подключить базовые стили Vite, если они вам нужны, 
// но Bootstrap полностью перекроет их своими стилями.
// import './index.css' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
