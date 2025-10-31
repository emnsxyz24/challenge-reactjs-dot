import { useState } from "react";
import { useNavigate } from "react-router";

export function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!username || !password) {
            alert("Username dan password tidak boleh kosong");
            return;
        }

        if (isLogin) {
            const storedUser = localStorage.getItem("user_" + username);

            if (storedUser) {
                const userData = JSON.parse(storedUser);
                if (userData.password === password) {
                    localStorage.setItem("currentUser", username);
                    console.log("Login Berhasil");

                    navigate("/");
                } else {
                    alert("Password salah");
                }
            } else {
                alert("Username tidak ditemukan");
            }
        } else {
            const existingUser = localStorage.getItem("user_" + username);

            if (existingUser) {
                alert("Username sudah digunakan");
                return;
            }

            const userData = {
                username: username,
                password: password
            };
            localStorage.setItem("user_" + username, JSON.stringify(userData));
            console.log("Sign up Berhasil");

            setIsLogin(true);
            setPassword("");
            alert("Akun berhasil dibuat! Silakan login.");
        }
    };

    return (
        <div className="h-screen w-full flex justify-center items-center bg-[#bacada]">
            <div className="w-full m-auto p-4 max-w-md rounded-xl shadow-xl bg-[#f3f0f0]">
                <h2 className="text-2xl font-bold mb-4">{isLogin ? "Login" : "Sign Up"}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1">Username:</label>
                        <input
                            className="border w-full p-2 rounded-xl"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Masukkan username"
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Password:</label>
                        <input
                            className="border w-full p-2 rounded-xl"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Masukkan password"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-600"
                    >
                        {isLogin ? "Login" : "Sign Up"}
                    </button>
                </form>

                <div className="mt-4 text-center">
                    <button
                        onClick={() => {
                            setIsLogin(!isLogin);
                        }}
                        className="text-blue-500 hover:underline"
                    >
                        {isLogin ? "Belum punya akun? Sign Up" : "Sudah punya akun? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
}