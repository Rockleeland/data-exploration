import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { ParsedData } from '../utils/fileParser'

export interface DataSet {
  id: string
  name: string
  data: ParsedData
  uploadDate: Date
}

interface DataStore {
  dataset: DataSet | null
  isLoading: boolean
  error: string | null
  
  setData: (name: string, data: ParsedData) => void
  clearData: () => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const useDataStore = create<DataStore>()(
  devtools(
    (set) => ({
      dataset: null,
      isLoading: false,
      error: null,

      setData: (name: string, data: ParsedData) => {
        
        const dataset: DataSet = {
          id: `${name}-${Date.now()}`,
          name,
          data,
          uploadDate: new Date(),
        }

        set({
          dataset,
          error: null,
        })
      },

      clearData: () => {
        set({ dataset: null })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      setError: (error: string | null) => {
        set({ error })
      },
    }),
    {
      name: 'data-store',
    }
  )
)
