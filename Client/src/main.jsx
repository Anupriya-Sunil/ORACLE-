
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import MainRouter from './Routes/MainRouter.jsx'
import '../public/css/Global.css'
import { ThemeProvider } from './context/ThemeContext.jsx'
createRoot(document.getElementById('root')).render(
  <ThemeProvider>

    <BrowserRouter>
      <MainRouter />
    </BrowserRouter>
  </ThemeProvider>
)
