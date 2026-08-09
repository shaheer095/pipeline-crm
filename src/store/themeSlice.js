import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'crm.theme'

function loadInitial() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: loadInitial() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark'
      localStorage.setItem(STORAGE_KEY, state.mode)
    },
    setTheme(state, action) {
      state.mode = action.payload
      localStorage.setItem(STORAGE_KEY, state.mode)
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export default themeSlice.reducer
