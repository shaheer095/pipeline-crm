import { createSlice } from '@reduxjs/toolkit'
import { NOTIFICATIONS } from '../data/mockData'

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: { items: NOTIFICATIONS },
  reducers: {
    markAsRead(state, action) {
      const item = state.items.find((n) => n.id === action.payload)
      if (item) item.read = true
    },
    markAllAsRead(state) {
      state.items.forEach((n) => (n.read = true))
    },
  },
})

export const { markAsRead, markAllAsRead } = notificationsSlice.actions
export default notificationsSlice.reducer
