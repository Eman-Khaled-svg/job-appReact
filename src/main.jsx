import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import JobsProvider from './context/ContextApi.jsx'
import { BrowserRouter } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <JobsProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </JobsProvider>
  </StrictMode>,
)
