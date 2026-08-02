import { useNavigate } from "react-router-dom";

function Login({ users, setCurrentUser }) {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.emailId.value;
    const password = e.target.password.value;

    const foundUser = users.find(
      (u) => u.emailId === email && u.password === password
    );

    if (foundUser) {
      setCurrentUser(foundUser); 

      // Redirect based on role
      if (foundUser.role === "client") {
        navigate("/client-dashboard");
      } else if (foundUser.role === "vendor") {
        navigate("/vendor-dashboard");
      } else if (foundUser.role === "admin") {
        navigate("/admin-dashboard");
      }
    } else {
      alert("Invalid email or password.");
    }
  };

  return (
    <form onSubmit={handleLogin} className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Login</h1>
      <input type="email" name="emailId" placeholder="Email" className="border p-2 w-full" />
      <input type="password" name="password" placeholder="Password" className="border p-2 w-full" />
      <button type="submit" className="bg-amber-500 text-white px-4 py-2 rounded w-full">Login</button>
    </form>
  );
}

export default Login;
