

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../Services/Authapi";
import { toast } from "react-toastify";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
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

      const res = await API.post("/auth/register", formData);

      toast.success(res.data.message || "Registration Successful ", {
        autoClose: 1200,
      });

      navigate("/login");
    } catch (error) {
      console.log("error", error);

      toast.error("Something went wrong", {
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
          font-family: "Poppins", sans-serif;
        }

        body{
          background:#0f172a;
        }

        .register-container{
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

        /* Background Blur Circles */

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

        .register-card{
          width:400px;
          background:rgba(255,255,255,0.08);
          backdrop-filter:blur(15px);
          border:1px solid rgba(255,255,255,0.1);
          border-radius:25px;
          padding:40px;
          color:white;
          box-shadow:0 8px 32px rgba(16, 232, 52, 0.4);
          animation:fadeIn 0.8s ease;
          z-index:10;
           
  
        }

        @keyframes fadeIn{
          from{
            opacity:0;
            transform:translateY(30px);
          }
          to{
            opacity:1;
            transform:translateY(0px);
          }
        }


           @keyframes flipInLeftToRight {
  from {
    opacity: 0;
    transform: perspective(1000px) rotateY(90deg);
  }

  to {
    opacity: 1;
    transform: perspective(1000px) rotateY(0deg);
  }
}

.flip-animation {
  animation: flipInLeftToRight 0.6s ease forwards;
  transform-origin: right center;
}

        .title{
          text-align:center;
          margin-bottom:10px;
          font-size:32px;
          font-weight:700;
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
          transition:0.3s;
          border:1px solid transparent;
        }

        .input-group input::placeholder{
          color:#cbd5e1;
        }

        .input-group input:focus{
          border:1px solid #21f20a;
          background:rgba(255,255,255,0.15);
          transform:scale(1.02);
           box-shadow:0 8px 20px rgba(29, 219, 19, 0.4);
        }

        .register-btn{
          width:100%;
          padding:15px;
          border:none;
          border-radius:14px;
          background:linear-gradient(
            135deg,
            #7b7c7e,
            #18c560
          );
          color:white;
          font-size:16px;
          font-weight:600;
          cursor:pointer;
          transition:0.3s;
          margin-top:10px;
        }

        .register-btn:hover{
          transform:translateY(-3px);
          box-shadow:0 8px 20px rgba(219, 19, 19, 0.4);
        }

        .register-btn:active{
          transform:scale(0.98);
        }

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

          .register-card{
            width:90%;
            padding:30px 20px;
          }

          .title{
            font-size:26px;
          }
        }

      `}</style>

      <div className="register-container">
        {/* Background Animation */}

        <div className="circle circle1"></div>
        <div className="circle circle2"></div>

        {/* Card */}

        <div className="register-card flip-animation">
          <h1 className="title">Create Account</h1>

          <p className="subtitle">Join us and start your journey today ✨</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                onChange={handleChange}
                required
              />
            </div>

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
                placeholder="Create password"
                onChange={handleChange}
                required
              />
            </div>

            <button className="register-btn" type="submit" disabled={loading}>
              {loading ? <div className="spinner"></div> : "Register"}
            </button>
          </form>

          <div className="bottom-text">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </>
  );
}
