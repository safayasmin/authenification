import axios from "axios"

const API = "http://localhost:3000"

export const loginUser = async (email, password) => {
  const res = await axios.get(
    `${API}/users?email=${email}&password=${password}`
  )
  return res.data[0]
}

export const registerUser = async (userData) => {
  const res = await axios.post(
    `${API}/users`,
    userData
  )

  return res.data
}

export const getUserById = async (id) => {
  const res = await axios.get(
    `${API}/users/${id}`
  )

  return res.data
}

export const checkUsernameExists = async (
  username
) => {
  const res = await axios.get(
    `${API}/users?username=${username}`
  )

  return res.data.length > 0
}