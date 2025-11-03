// import { useState } from "react";
// import { motion } from "framer-motion";

// const Register = () => {
//   console.log(useState)
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({ email: "", password: "", name: "" });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(isLogin ? "Logging in..." : "Registering...", formData);

//     if (!isLogin) {
//       setFormData({ email: "", password: "", name: "" });
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-screen">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         exit={{ opacity: 0, scale: 0.8 }}
//         transition={{ duration: 1 }}
//         className="border-1 p-6 rounded-lg shadow-lg w-96 bg-slate-400 backdrop-blur-md backdrop-filter-none bg-opacity-30 border-transparent"
//       >
//         <motion.h2 
//           key={isLogin ? "login" : "register"} 
//           initial={{ y: -10, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.3 }}
//           className="text-2xl font-bold text-center mb-4"
//         >
//           {isLogin ? "Login" : "Register"}
//         </motion.h2>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {!isLogin && (
//             <motion.input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full p-2 border rounded text-black"
//               required
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.3 }}
//             />
//           )}
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full p-2 border rounded text-black"
//             required
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             className="w-full p-2 border rounded text-black"
//             required
//           />
//           <motion.button
//             type="submit"
//             className="w-full bg-black text-white p-2 rounded"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             {isLogin ? "Login" : "Register"}
//           </motion.button>
//         </form>
//         <p className="text-center mt-4">
//           {isLogin ? "Don't have an account?" : "Already have an account?"} 
//           <motion.button
//             onClick={() => setIsLogin(!isLogin)}
//             className="text-yellow-400 hover:underline ml-1"
//             whileHover={{ scale: 1.1 }}
//           >
//             {isLogin ? "Register" : "Login"}
//           </motion.button>
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default Register;

import { useState } from "react";
// import { motion } from "framer-motion";
 
 const Register = () => {
   return (
     <div>Hello my name is khan and i am not a  terrorist
     </div>
   )
 }
 
 export default Register