import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import themeReducer from './themeSlice'
import notificationsReducer from './notificationsSlice'
import crmReducer from './crmSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    notifications: notificationsReducer,
    crm: crmReducer,
  },
})
