import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../Services/Authapi";

import { toast } from "react-toastify";
export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post("/auth/login", formData); // humne login kiya phir server ne token generate karke diya response mai...👇

      // Save User Data

      localStorage.setItem("token", res.data.token); // phir maine response ko localStorage mai save kr diya..👈


      //get request......
      const profileRes = await API.get("/auth/profile");  //Ye line sirf protected route test karne ke liye hai.

      toast.success(res.data.message || "Login Success", {
        autoClose: 1200,
      });

      setTimeout(() => {
        navigate("/registration");
      }, 2000);
    } catch (error) {
      console.log(error);

      toast.error("Login Invalid", error, {
        autoClose: 1500,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:"Poppins",sans-serif;
        }

        body{
          background:#0f172a;
        }

        .login-container{
          min-height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:
          linear-gradient(
            135deg,
            #0f172a,
            #111827,
            #1e293b
          );
          overflow:hidden;
          position:relative;
        }

        /* Animated Background */

        .circle{
          position:absolute;
          border-radius:50%;
          filter:blur(80px);
          opacity:0.5;
          animation:float 6s ease-in-out infinite;
        }


        @keyframes float{

          0%{
            transform:translateY(0px);
          }

          50%{
            transform:translateY(-20px);
          }

          100%{
            transform:translateY(0px);
          }
        }

        /* Card */

        .login-card{
          width:400px;
          padding:40px;
          border-radius:25px;
          background:rgba(255,255,255,0.08);
          backdrop-filter:blur(15px);
          border:1px solid rgba(119, 120, 122, 0.1);
          box-shadow:0 8px 32px rgba(10, 222, 70, 0.4);
          color:white;
          z-index:10;
          animation:fadeIn 0.8s ease;
        }

      


        @keyframes flipInLeftToRight {
  from {
    opacity: 0;
    transform: perspective(1000px) rotateY(-90deg);
  }

  to {
    opacity: 1;
    transform: perspective(1000px) rotateY(0deg);
  }
}

.flip-animation {
  animation: flipInLeftToRight 0.6s ease forwards;
  transform-origin: left center;
}

        .title{
          text-align:center;
          font-size:32px;
          font-weight:700;
          margin-bottom:10px;
            color:white 
        }

        .subtitle{
          text-align:center;
          color:#cbd5e1;
          margin-bottom:30px;
          font-size:14px;
        }

        .input-group{
          margin-bottom:20px;
        }

        .input-group input{
          width:100%;
          padding:15px;
          border:none;
          outline:none;
          border-radius:14px;
          background:rgba(255,255,255,0.1);
          color:white;
          font-size:15px;
          border:1px solid transparent;
          transition:0.3s;
        }

        .input-group input::placeholder{
          color:#cbd5e1;
        }

        .input-group input:focus{
          border:1px solid #16e939;
          background:rgba(255,255,255,0.15);
          transform:scale(1.02);
           box-shadow:0 8px 20px rgba(19, 219, 36, 0.4);
        }

        /* Forgot Password */

        .forgot{
          text-align:right;
          margin-bottom:20px;
        }

        .forgot a{
          color:#93c5fd;
          font-size:14px;
          text-decoration:none;
        }

        .forgot a:hover{
          text-decoration:underline;
        }

        /* Button */

        .login-btn{
          width:100%;
          padding:15px;
          border:none;
          border-radius:14px;
          background:
          linear-gradient(
            135deg,
            #b7bac0,
            #0ed76c
          );
          color:white;
          font-size:16px;
          font-weight:600;
          cursor:pointer;
          transition:0.3s;
        }

        .login-btn:hover{
          transform:translateY(-3px);
          box-shadow:0 8px 20px rgba(243, 16, 16, 0.4);
        }

        .login-btn:active{
          transform:scale(0.98);
        }

        /* Bottom Text */

        .bottom-text{
          margin-top:20px;
          text-align:center;
          color:#cbd5e1;
          font-size:14px;
        }

        .bottom-text a{
          color:#60a5fa;
          text-decoration:none;
          font-weight:600;
        }

        .bottom-text a:hover{
          text-decoration:underline;
        }

        /* Loading Spinner */

        .spinner{
          width:18px;
          height:18px;
          border:3px solid rgba(255,255,255,0.3);
          border-top:3px solid white;
          border-radius:50%;
          animation:spin 1s linear infinite;
          margin:auto;
        }

        @keyframes spin{
          100%{
            transform:rotate(360deg);
          }
        }

        @media(max-width:450px){

          .login-card{
            width:90%;
            padding:30px 20px;
          }

          .title{
            font-size:26px;
          }
        }

      `}</style>

      <div className="login-container">
        {/* Background Animation */}
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>

        {/* Login Card */}

        <div className="login-card flip-animation">
          <h1 className="title">Welcome Back</h1>

          <p className="subtitle">Login to continue your journey ✨</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handleChange}
                required
              />
            </div>

            {/* <div className="forgot">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div> */}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? <div className="spinner"></div> : "Login"}
            </button>
          </form>

          <div className="bottom-text">
            Don't have an account? <Link to="/Register">Register</Link>
          </div>
        </div>
      </div>
    </>
  );
}
