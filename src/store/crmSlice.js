import { createSlice } from '@reduxjs/toolkit'
import { CUSTOMERS } from '../data/mockData'

const crmSlice = createSlice({
  name: 'crm',
  initialState: { customers: CUSTOMERS },
  reducers: {
    addCustomer(state, action) {
      const nextId = Math.max(0, ...state.customers.map((c) => c.id)) + 1
      state.customers.unshift({ id: nextId, ...action.payload })
    },
    updateStage(state, action) {
      const { id, stage } = action.payload
      const c = state.customers.find((c) => c.id === id)
      if (c) c.stage = stage
    },
  },
})

export const { addCustomer, updateStage } = crmSlice.actions
export default crmSlice.reducer
