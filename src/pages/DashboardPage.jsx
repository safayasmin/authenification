import { useAuth } from "../contexts/AuthContext"

const DashboardPage = () => {
  const { user, logout } =
    useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-xl text-center">
        <img
          src={user.avatar}
          alt=""
          className="w-24 h-24 rounded-full mx-auto"
        />

        <h1 className="text-2xl font-bold mt-4">
          {user.fullName}
        </h1>

        <p>
          @{user.username}
        </p>

        <p>{user.email}</p>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-5 py-2 rounded mt-5"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default DashboardPage