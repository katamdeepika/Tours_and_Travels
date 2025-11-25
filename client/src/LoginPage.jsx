// import React from "react";

// const LoginPage = () => {
//   return (
//     <>
//       <style>{`
//         .login-container {
//           width: 300px;
//           margin: 80px auto;
//           padding: 30px;
//           background-color: #fff;
//           border-radius: 8px;
//           box-shadow: 0 0 12px rgba(0, 0, 0, 0.15);
//           text-align: center;
//         }
//         .login-container h2 {
//           margin-bottom: 20px;
//           color: #007bff;
//         }
//         .login-container label {
//           display: block;
//           text-align: left;
//           margin-top: 15px;
//         }
//         .login-container input {
//           width: 100%;
//           padding: 10px;
//           margin-top: 5px;
//           border: 1px solid #ccc;
//           border-radius: 5px;
//         }
//         .login-container button {
//           width: 100%;
//           margin-top: 20px;
//           padding: 10px;
//           background-color: #007bff;
//           border: none;
//           color: white;
//           font-size: 16px;
//           border-radius: 5px;
//           cursor: pointer;
//         }
//         .login-container button:hover {
//           background-color: #0056b3;
//         }
//         .register-link {
//           margin-top: 15px;
//           font-size: 14px;
//         }
//         .back a {
//           text-decoration: none;
//           color: black;
//         }
//       `}</style>
//       <div className="login-container">
//         <h2>Login to Tours and Travels</h2>
//         <form action="#" method="post">
//           <label htmlFor="email">Email:</label>
//           <input type="email" id="email" name="email" required />

//           <label htmlFor="password">Password:</label>
//           <input type="password" id="password" name="password" required />

//           <button type="submit">Login</button>
//           <p className="register-link">
//             Don't have an account? <a href="register.html">Register here</a>
//           </p>
//           <p className="back">
//             <a href="homepage.html">⬅️ Back to home</a>
//           </p>
//         </form>
//       </div>
//     </>
//   );
// };

// export default LoginPage;




import React from "react";
import { Link } from 'react-router-dom'; 
import "./LoginPage.css";

const LoginPage = () => {
  return (
    <div className="login-container">
      <h2>Login to Tours and Travels</h2>
      <form action="#" method="post">
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required />

        <button type="submit">Login</button>
        {/* <p className="register-link">
          Don't have an account? <a href="register.html">Register here</a>
        </p>
        <p className="back">
          <a href="homepage.html">⬅️ Back to home</a>
        </p> */}
        <p className="register-link">
              Don't have an account? <Link to="/register">Register here</Link>
        </p>
        <p className="back">
              <Link to="/">⬅️ Back to home</Link>
        </p>

      </form>
    </div>
  );
};

export default LoginPage;
