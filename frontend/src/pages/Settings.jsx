import { useState } from "react"
import Layout from "../components/Layout"
import Spinner from "../components/Spinner"

const Settings = () =>{
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [loading, setLoading] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate async update
    await new Promise((r) => setTimeout(r, 600))
    setLoading(false)
    // You can replace the console with your actual update logic
    console.log("[v0] Profile updated:", form)
  }

  const onDelete = async () => {
    const ok = confirm("Are you sure you want to delete your account?")
    if (!ok) return
    // Simulate async delete
    await new Promise((r) => setTimeout(r, 600))
    console.log("[v0] Account deleted")
  }

  return (
    <Layout showHeader={false} showFooter={false}>
      <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
        {/* Header outside the panel, top-left */}
        <h1 className="text-pretty text-2xl md:text-3xl font-semibold mb-6 text-white">User Profile</h1>

        {/* Panel */}
        <section className="relative rounded-2xl border border-white/70 p-6 md:p-10">
          {/* Title centered inside panel top */}
          <div className="mb-8 md:mb-10">
            <h2 className="text-center text-xl md:text-2xl font-semibold text-white">Update Profile</h2>
          </div>

          <form onSubmit={onSubmit} className="space-y-6 md:space-y-8">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm md:text-base mb-2 text-gray-100">
                Update Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your name"
                /* inputs: bg-white/5, subtle outline, indigo focus per snippet */
                className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm md:text-base mb-2 text-gray-100">
                Update Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@example.com"
                className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm md:text-base mb-2 text-gray-100">
                Current Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={onChange}
                placeholder="********"
                className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm md:text-base mb-2 text-gray-100">
                New Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={onChange}
                placeholder="********"
                className="block w-full rounded-md bg-white/5 px-3 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:py-1.5 sm:text-sm/6"
              />
            </div>

            {/* Actions row: Update left, Delete right */}
            <div className="pt-2 md:pt-4 flex items-center justify-between">
              <button
                type="submit"
                disabled={loading}
                className="rounded-md border border-white/70 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors disabled:opacity-60 hover:cursor-pointer"
              >
                {loading ? "Updating..." : "Update"}
              </button>

              <button
                type="button"
                onClick={onDelete}
                className="rounded-md border border-white/70 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors hover:cursor-pointer"
              >
                Delete Account
              </button>
            </div>
          </form>
          
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl" />
        </section>
      </div>
    </Layout>
  )
}
export default Settings;