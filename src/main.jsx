import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './polish.css'

// No StrictMode: the original page ran effects exactly once, and the
// marquee / glow loops are written for single-mount behaviour.
createRoot(document.getElementById('root')).render(<App />)
