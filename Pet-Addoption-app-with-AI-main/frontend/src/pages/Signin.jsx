
// import axios from "axios"
import { BACKEND_URL } from "../config"
import { Link, useNavigate, } from "react-router-dom"
import logo from "./images/logo.png";

import {ToastContainer} from "react-toastify"
import { useState } from "react"
import { handleError, handleSuccess } from "../utils"


// import { longFormatters } from "date-fns"


const Signup = () => {

const [LoginInfo, setLoginInfo]  = useState({
  username : "",
  password: ""
})

const navigate = useNavigate()
const handleChange = (e) => {
  const {name, value} = e.target
  console.log(name, value);
  const copyLoginInfo = {...LoginInfo}
  copyLoginInfo[name] = value
  setLoginInfo(copyLoginInfo)
  
}

console.log("signupInfo -> ",LoginInfo);

async function handleSignIn(e){
   e.preventDefault()

   const { username, password} = LoginInfo
   if (!username || !password) {
    return handleError("username & password is requires")
   }
   try {
    const url = "http://localhost:5000/signin"

    const response = await fetch(url,{
      method:"POST",
      headers:{
        "content-Type":"application/json"
      },
      body:JSON.stringify(LoginInfo)
    })

    const result = await response.json()
    const { success, token, username, message, error} = result

    if (success) {
      handleSuccess(message)
      localStorage.setItem("token",token)
      localStorage.setItem("loggInuser",username)

      setTimeout(() => {
        navigate("/home")
      },1000)
    }else if(error){
      const details = error?.details[0].message
      handleError(details)
    }else if(!success){
      handleError(message)
    }
    console.log(result);
    

   } catch (err) {
    handleError(err)
   }

}


  return (
    <div>




{/* //++++++++++++++++++++++++++++++++++++++++++++ */}


<section className="bg-gray-200 h-screen dark:bg-gray-900">
  <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
   
      <a href="#" className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
          <img src={logo} alt="" className="w-[200px]" />
                   <p style={{fontFamily:"serif ",lineHeight:"0.2"}}
                   className="text-3xl">SecondChance Pets</p>
       </a>

    <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
      <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
          SignIn your an account
        </h1>


        <form className="space-y-4 md:space-y-6" action="#" onSubmit={handleSignIn}>

          <div>

            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Your email
            </label>

            <input
            autoFocus
            onChange={handleChange}
              type="email"
              name="username"
              id="email"
              value={LoginInfo.username}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                         focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                         dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                         dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="name@company.com"
              // required
            />
          </div>

          <div>

            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
             onChange={handleChange}
             value={LoginInfo.password}

              placeholder="••••••••"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                         focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                         dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                         dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              // required
            />
          </div>

          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="terms"
                aria-describedby="terms"
                type="checkbox"
                className="w-4 h-4 border border-gray-300 rounded bg-gray-50 
                           focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 
                           dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800"
                // required
              />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="terms" className="font-light text-gray-500 dark:text-gray-300">
                I accept the{' '}
                <a className="font-medium text-primary-600 hover:underline dark:text-primary-500" href="#">
                  Terms and Conditions
                </a>
              </label>
            </div>
          </div>
          <button
    
            type="submit"
            className="w-full text-black bg-primary-600 border-2 hover:bg-primary-700 
                       focus:ring-4 focus:outline-none focus:ring-primary-300 
                       font-medium rounded-lg text-sm px-5 py-2.5 text-center 
                       dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
          >
            Create an account
          </button>
          <p className="text-sm font-light text-gray-500 dark:text-gray-400">
            Does't have an account?{' '}
            <Link to="/" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
              Signup here
            </Link>
          </p>
        </form>
      </div>
    </div>
  </div>
</section>





<ToastContainer/>
      
    </div>





  )
}

export default Signup
