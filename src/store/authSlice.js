import { createSlice } from '@reduxjs/toolkit'
import { USERS } from '../data/mockData'

const STORAGE_KEY = 'crm.auth'

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    /* ignore corrupted storage */
  }
  return { user: null, status: 'idle', error: null }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: loadInitialState(),
  reducers: {
    loginStart(state) {
      state.status = 'loading'
      state.error = null
    },
    loginSuccess(state, action) {
      state.status = 'succeeded'
      state.user = action.payload
      state.error = null
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    },
    loginFailure(state, action) {
      state.status = 'failed'
      state.error = action.payload
    },
    logout(state) {
      state.user = null
      state.status = 'idle'
      state.error = null
      localStorage.removeItem(STORAGE_KEY)
    },
    updateProfile(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      }
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, updateProfile } = authSlice.actions

// Thunk-free async simulation kept simple and dependency-light.
export function login({ email, password }) {
  return (dispatch) => {
    dispatch(loginStart())
    return new Promise((resolve) => {
      setTimeout(() => {
        const match = USERS.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        )
        if (match) {
          const { password: _pw, ...safeUser } = match
          dispatch(loginSuccess(safeUser))
          resolve({ ok: true })
        } else {
          dispatch(loginFailure('Invalid email or password.'))
          resolve({ ok: false })
        }
      }, 500)
    })
  }
}

export default authSlice.reducer
