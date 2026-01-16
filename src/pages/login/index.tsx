import { useState } from "react";
import { loginUser } from "../../service/login-service";
import { useAuth } from "../../context/authcontext";

export default function Login() {

     const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
   
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError(null);

    try {
      const res = await loginUser({
        username,
        password,
        expiresInMins: 30,
      });

      login(res); 
    } catch (err) {
      setError("Login yoki parol noto‘g‘ri");
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-200 via-slate-800 to-slate-900">
      
      <div className="w-full max-w-md bg-emerald-800 border border-slate-700 rounded-2xl shadow-2xl p-8">
 
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-slate-400 mt-2">Login to your account</p>
              
              
              </div>
                  {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Login
            </label>
            <input
              type="text"
              placeholder="Enter your login"
       className="
  w-full px-4 py-3 rounded-xl
  bg-emerald-800 text-white placeholder-slate-500
  border border-slate-700
  caret-emerald-400
  focus:outline-none
  focus:ring-2 focus:ring-emerald-500
  focus:border-emerald-500
  focus:ring-offset-0
  transition
"


                                onChange={(e) => setUsername(e.target.value)}
            />
          </div>

       
          <div>
            <label className="block text-sm text-slate-300 mb-1">
              Password
            </label>
            <input
                          type="password"
                                onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="  w-full px-4 py-3 rounded-xl
  bg-emerald-800 text-white placeholder-slate-500
  border border-slate-700
  caret-emerald-400
  focus:outline-none
  focus:ring-2 focus:ring-emerald-500
  focus:border-emerald-500
  focus:ring-offset-0
  transition"
            />
          </div>

       
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
              <input type="checkbox" className="accent-blue-500" />
              Remember me
            </label>

            <button
              type="button"
              className="text-blue-500 hover:text-blue-400 transition"
            >
              Forgot password?
            </button>
          </div>

          <button
                      type="submit"
                          disabled={loading}
            className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold
                       hover:bg-blue-500 active:scale-[0.98] transition"
          >
            {loading ? "Kirilmoqda..." : "Login"}
          </button>
        </form>

      
     
      </div>
    </div>
  );
}
