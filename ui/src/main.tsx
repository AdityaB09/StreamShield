import EngineConnection from './EngineConnection';
import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<EngineConnection><App /></EngineConnection>)
