import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css'
import './styles.css'

const root = document.getElementById('root')!
const app = <BrowserRouter><App /></BrowserRouter>

const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.page === pathname && root.querySelector('main')) hydrateRoot(root, app)
else createRoot(root).render(app)
