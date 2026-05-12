import { useState } from "react"

import { useNavigate } from "react-router-dom"

import { useAuth } from "../contexts/AuthContext"

import toast from "react-hot-toast"

import { validateEmail } from "../utils/validation"

const RegisterPage = () => {
  const { register } = useAuth()

  const navigate = useNavigate()

  const [show, setShow] =
    useState(false)

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    fullName: ""
  })
  

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (form.username.length < 3) {
      return toast.error(
        "Username min 3 chars"
      )
    }

    if (
      !validateEmail(form.email)
    ) {
      return toast.error(
        "Invalid Email"
      )
    }

    if (form.password.length < 6) {
      return toast.error(
        "Password min 6 chars"
      )
    }

    try {
      await register({
        ...form,

        avatar: `https://i.pravatar.cc/150?u=${form.email}`,

        createdAt:
          new Date().toISOString()
      })

      toast.success(
        "Registration Success"
      )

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
          Register
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              username:
                e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              fullName:
                e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) =>
            setForm({
              ...form,
              email:
                e.target.value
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
          Register
        </button>
      </form>
    </div>
  )
}

export default RegisterPage