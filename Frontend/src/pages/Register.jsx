import { useState } from "react"

export default function Register() {

  const initialState = {
    UserName: "",
    email: "",
    password: "",
    confirmPassword: "",
    errors: {},
    loading: false

  }

  const [form, setForm] = useState(initialState)

  const handleChange = ((e) => {
    const newform = {
      ...form,
      [e.target.name]: e.target.value
    }
    setForm(newform)

  })

  const handleSubmit = ((e) => {
    e.preventDefault()

    let existingUser = []

    try {
      const storeg = localStorage.getItem("User")
      if (storeg) {
        const parsed = JSON.parse(storeg)
        existingUser = Array.isArray(parsed) ? parsed : []
      }
    } catch (error) {
      console.log("Error reading localstoreg:", error)
      existingUser = []
    }

    const newUser = {
      FirstName: form.FirstName,
      LastName: form.LastName,
      email: form.email,
      password: form.password,
      confirmPassword: form.confirmPassword,
    }

    existingUser.push(newUser)

    localStorage.setItem("User", JSON.stringify(existingUser))
    console.log("User Registered", newUser)

    setForm(initialState)


  })

  const fields = [
    { lable: "Username", id: "uname", name: "UserName", type: "text" },
    { lable: "Email", id: "email", name: "email", type: "email" },
    { lable: "Password", id: "password", name: "password", type: "password" },
    { lable: "confirmPassword", id: "confirmPassword", name: "confirmPassword", type: "password" },
  ]


  return (


    <>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
        >
          <fieldset className="space-y-5">
            <legend className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
              Create Account
            </legend>

            {fields.map((field) => (
              <div key={field.id} className="space-y-1">
                <label 
                htmlFor={field.id}
                className="block text-sm font-semibold text-gray-700 ml-1"
                >
                  {field.lable}
                </label>
                <input
                  type={field.type}
                  id={field.id}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder={`Enter Your ${field.lable.toLowerCase()}`}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50
                  focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                  transition-all duration-200 outline-none placeholder:text-gray-400"
                />
              </div>
            ))}

            <div className="pt-4">
              <button
               type="submit"
               className="w-full bg-indigo-600 border hover:bg-indigo-700 text-white font-bold py-3 px-4
                          rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98]"
              >
                Sign Up
              </button>
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">Already have an account? <a href="#" className="text-indigo-600 font-medium hover:underline">
              Log in</a></p>
          </fieldset>
        </form>
      </div>
      {/* <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Register</legend>
          <div>
            <label htmlFor="fname"> First name:</label>
            <input
            className="border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Enter Name"
              value={form.FirstName}
              onChange={handleChange}
              name="FirstName"
              id="fname" />
          </div>
          <div>
            <label htmlFor="lname"> Last name:</label>
            <input type="text"
              value={form.LastName}
              onChange={handleChange} name="LastName" id="lname" />
          </div>
          <div>
            <label htmlFor="email"> Email:</label>
            <input type="email"
              value={form.email}
              onChange={handleChange} name="email" id="email" />
          </div>
          <div>
            <label htmlFor="password"> Password:</label>
            <input type="password" onChange={handleChange}
              value={form.password}
              name="password" id="password" />
          </div>
          <div>
            <label htmlFor="confirmPassword"> confirmPassword:</label>
            <input type="password"
              value={form.confirmPassword}
              onChange={handleChange} name="confirmPassword" id="confirmPassword" />
          </div>
          <div>
            <input type="submit" />
          </div>
        </fieldset>
      </form> */}
    </>
  )
}
