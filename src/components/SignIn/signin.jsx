import axios from "axios";
import { useContext, useState } from "react";
import { authContext } from "../../context/authContext";
// import { authContext } from "../../context/authContext";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const {setAuth,settype} = useContext(authContext)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const res = await  axios.post("http://localhost:4000/user/login/",
          { Email: email, Password: password }

        )
        console.log(res);
        localStorage.setItem("token", JSON.stringify(res.data.userId.id));
        localStorage.setItem("type", JSON.stringify(res.data.userId.type));
        setAuth(res.data.userId.id)
        settype(res.data.userId.type)
        alert("Sign in successful!");
    } catch (error) {
      console.log(error);
      alert("An error occurred during sign up. Please try again.")
      
    }
   
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-primary to-secondary">
      
      <div className="bg-white p-8 rounded-xl shadow-lg w-[350px]">
        
        <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Remember me */}
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#" className="text-orange-500 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Sign In
          </button>

          {/* Signup link */}
          <p className="text-center text-sm">
            Don't have an account?{" "}
            <a href="#" className="text-orange-500 hover:underline">
              Sign Up
            </a>
          </p>

        </form>
      </div>

    </div>
  );
};

export default SignIn;