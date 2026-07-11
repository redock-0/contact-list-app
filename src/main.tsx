import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { RouterProvider, createRouter } from '@tanstack/react-router'
import './contactsPage.css'
import ContactsApp from './contactsPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContactsApp />
  </StrictMode>,
)
