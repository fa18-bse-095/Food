<<<<<<< HEAD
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

import React from "react";
// import { CONTACT } from "../constants";
import { motion } from "framer-motion";
 
 const Register = () => {
   return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="w-full flex justify-center items-center py-10 bg-transparent"
      >
        <motion.form
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
          action="https://formsubmit.co/yasinahmad919@gmail.com"
          method="POST"
          className="w-full max-w-2xl bg-gray-800 bg-opacity-50 rounded-2xl shadow-lg p-8 md:p-10"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-3xl font-semibold text-center text-indigo-400 mb-8"
          >
            Contact Me
          </motion.h2>

          <div className="flex flex-col md:flex-row gap-6 mb-6">
            {/* Name */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-full md:w-1/2 relative"
            >
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Name"
                className="peer w-full rounded-md border border-gray-700 bg-gray-900 bg-opacity-60 py-3 px-4 text-base text-gray-100 placeholder-transparent outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-800 transition-all duration-200"
                required
              />
              <label
                htmlFor="name"
                className="absolute left-4 -top-5 text-sm text-indigo-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-indigo-400"
              >
                Name
              </label>
            </motion.div>

            {/* Email */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-full md:w-1/2 relative"
            >
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                className="peer w-full rounded-md border border-gray-700 bg-gray-900 bg-opacity-60 py-3 px-4 text-base text-gray-100 placeholder-transparent outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-800 transition-all duration-200"
                required
              />
              <label
                htmlFor="email"
                className="absolute left-4 -top-5 text-sm text-indigo-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-indigo-400"
              >
                Email
              </label>
            </motion.div>
          </div>

          {/* Subject */}
          <motion.div whileHover={{ scale: 1.02 }} className="relative mb-6">
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="Subject"
              className="peer w-full rounded-md border border-gray-700 bg-gray-900 bg-opacity-60 py-3 px-4 text-base text-gray-100 placeholder-transparent outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-800 transition-all duration-200"
              required
            />
            <label
              htmlFor="subject"
              className="absolute left-4 -top-5 text-sm text-indigo-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-indigo-400"
            >
              Subject
            </label>
          </motion.div>

          {/* Message */}
          <motion.div whileHover={{ scale: 1.02 }} className="relative mb-6">
            <textarea
              id="message"
              name="message"
              placeholder="Message"
              className="peer h-36 w-full resize-none rounded-md border border-gray-700 bg-gray-900 bg-opacity-60 py-3 px-4 text-base text-gray-100 placeholder-transparent outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-800 transition-all duration-200"
              required
            ></textarea>
            <label
              htmlFor="message"
              className="absolute left-4 -top-5 text-sm text-indigo-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-indigo-400"
            >
              Message
            </label>
          </motion.div>

          {/* Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full text-center"
          >
            <button
              type="submit"
              onClick={() => alert("Thank you for contacting us!")}
              className="rounded-md bg-indigo-500 py-3 px-10 text-lg font-medium text-white hover:bg-indigo-600 hover:shadow-lg transition-all duration-200 focus:outline-none"
            >
              Send Message
            </button>
          </motion.div>
        </motion.form>
      </motion.section>
    </>
   )
 }
 
=======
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
 
>>>>>>> e95dfb96d381e7cb90c3e9ccdadcabe66caab555
 export default Register