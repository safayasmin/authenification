import { useState } from "react"

import {
  Link,
  useNavigate
} from "react-router-dom"

import { useAuth } from "../contexts/AuthContext"

import toast from "react-hot-toast"

const LoginPage = () => {
  const { login } = useAuth()

  const navigate = useNavigate()

  const [show, setShow] =
    useState(false)

  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await login(
        form.email,
        form.password
      )

      toast.success("Login Success")

      navigate("/dashboard")
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value
            })
          }
        />

        <div className="relative">
          <input
            type={
              show
                ? "text"
                : "password"
            }
            placeholder="Password"
            className="w-full border p-3 rounded mb-4"
            onChange={(e) =>
              setForm({
                ...form,
                password:
                  e.target.value
              })
            }
          />

          <button
            type="button"
            className="absolute right-3 top-3"
            onClick={() =>
              setShow(!show)
            }
          >
            {show
              ? "Hide"
              : "Show"}
          </button>
        </div>

        <button className="bg-black text-white w-full py-3 rounded">
          Login
        </button>

        <p className="text-center mt-4">
          No account?

          <Link
            to="/register"
            className="text-blue-500 ml-2"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}

export default LoginPage