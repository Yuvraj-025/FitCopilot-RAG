import { useState, useCallback, useEffect } from 'react'
import { createUser, getUser, updateProfile } from '../api/client'

const STORAGE_KEY = 'fitcopilot_user'

export function useProfile() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  })
  const [profile, setProfile] = useState(user?.profile || null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const persistUser = (userData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
    setUser(userData)
    setProfile(userData.profile || null)
  }

  const login = useCallback(async (name, email) => {
    setIsLoading(true)
    setError(null)
    try {
      // Try creating user (idempotent — returns 400 if email exists)
      const res = await createUser({ name, email })
      persistUser(res.data)
      return res.data
    } catch (e) {
      // If user already exists, we can't look them up without a search endpoint
      // Simple MVP: tell the user the email is taken
      const msg = e.response?.data?.detail || 'Failed to create account'
      setError(msg)
      throw e
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refreshUser = useCallback(async () => {
    if (!user) return
    try {
      const res = await getUser(user.id)
      persistUser(res.data)
    } catch (e) {
      // Silent
    }
  }, [user?.id])

  const saveProfile = useCallback(async (profileData) => {
    if (!user) return
    setIsLoading(true)
    setError(null)
    try {
      const res = await updateProfile(user.id, profileData)
      setProfile(res.data)
      const updatedUser = { ...user, profile: res.data }
      persistUser(updatedUser)
      return res.data
    } catch (e) {
      setError(e.response?.data?.detail || 'Failed to save profile')
      throw e
    } finally {
      setIsLoading(false)
    }
  }, [user])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
    setProfile(null)
  }, [])

  return {
    user,
    profile,
    isLoading,
    error,
    login,
    saveProfile,
    refreshUser,
    logout,
  }
}
