import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react"

import {
  loginUser,
  registerUser,
  getUserById,
  checkUsernameExists
} from "../services/authApi"

const AuthContext = createContext()

export const useAuth = () =>
  useContext(AuthContext)

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  const [isLoading, setIsLoading] = useState(false)

  const login = async (email, password) => {
    setIsLoading(true)

    const foundUser = await loginUser(
      email,
      password
    )

    if (!foundUser) {
      setIsLoading(false)

      throw new Error("Invalid Credentials")
    }

    localStorage.setItem(
      "userId",
      foundUser.id
    )

    setUser(foundUser)

    setIsLoading(false)
  }

  const register = async (userData) => {
    setIsLoading(true)

    const exists =
      await checkUsernameExists(
        userData.username
      )

    if (exists) {
      setIsLoading(false)

      throw new Error(
        "Username already exists"
      )
    }

    const newUser =
      await registerUser(userData)

    localStorage.setItem(
      "userId",
      newUser.id
    )

    setUser(newUser)

    setIsLoading(false)
  }

  const logout = () => {
    localStorage.removeItem("userId")

    setUser(null)
  }

  const fetchCurrentUser = async () => {
    const id =
      localStorage.getItem("userId")

    if (!id) return

    const currentUser =
      await getUserById(id)

    setUser(currentUser)
  }

  const isAuthenticated = () => {
    return !!user
  }

  useEffect(() => {
    fetchCurrentUser()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider