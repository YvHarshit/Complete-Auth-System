import { useState, useRef, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from "axios"
import { toast } from 'react-toastify';

const ResetPassword = () => {

  const { backendUrl } = useContext(AppContext)
  // eslint-disable-next-line react-hooks/immutability
  axios.defaults.withCredentials = true

  const navigate = useNavigate();
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [otp, setOtp] = useState(0)
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false)

  const inputRefs = useRef([]);

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/reset-otp`, { email });

      if (data.success) {
        toast.success(data.message);
        setIsEmailSent(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response);
    }
  }

  const onSubmitOtp = async (e) => {
    e.preventDefault();

    const otpArray = inputRefs.current.map(e => e.value)
    setOtp(otpArray.join(''))
    setIsOtpSubmitted(true)
  }

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/reset-password`, { email, otp, newPassword });
      if (data.success) {
        toast.success(data.message);
        navigate('/login')
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message
      );
    }
  }

  return (


    <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400'>

      {!isEmailSent &&
        <form onSubmit={onSubmitEmail}
          className='bg-slate-900 p-8 rounded-lg  text-sm'>

          <h1 className='text-white text-3xl font-semibold text-center mb-4'> Reset Password </h1>
          <p className='text-indigo-300 text-md font-semibold text-center mb-4'> Enter Your Registered Email-Id</p>


          <div className='mb-5 flex items-center gap-3 w-full px-5 py-3 rounded-full bg-[#333A5c]'>
            <label className='text-white px-2 text-lg '> Email : </label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} required
              className='text-gray-100  rounded-full px-5 text-center  text-lg' type='text' placeholder='Email id' /> </div>)

          <button className='w-full py-2 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-lg mt-2 cursor-pointer hover:scale-105 transition-all'> Submit </button>
        </form>
      }


      {/* // OTP input form */}


      {!(isOtpSubmitted) && isEmailSent &&

        <form onSubmit={onSubmitOtp}
          className='bg-slate-900 p-8 rounded-lg w-100 text-sm'>
          <h1 className='text-white text-3xl font-semibold text-center mb-4'> Reset Password OTP </h1>
          <p className='text-indigo-300 text-md font-semibold text-center mb-4'> Enter 6-digits code sent to your Email-Id</p>

          <div className='flex justify-between mb-8'>

            {Array(6).fill(0).map((_, index) => (
              <input type='text' maxLength='1' key={index} required
                className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md mx-1'
                ref={e => inputRefs.current[index] = e}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>

          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 rounded-lg text-white text-semibold cursor-pointer hover:scale-105 transition-all'>
            Submit </button>

        </form>
      }
      {/* Enter new Password */}


      {(isOtpSubmitted) && isEmailSent &&
        <form onSubmit={onSubmitNewPassword}
          className='bg-slate-900 p-8 rounded-lg  text-sm'>

          <h1 className='text-white text-3xl font-semibold text-center mb-4'> New Password </h1>
          <p className='text-indigo-300 text-md font-semibold text-center mb-4'> Enter New Password Below </p>

          <div className='mb-4 flex items-center gap-3 w-full px-5 py-3 rounded-full bg[#333A5C]'>
            <label className='text-white text-xl p-2'> New Password :  </label>
            <input className='bg-gray-200 outline-none text-lg text-black rounded-lg p-2' type='password' placeholder='New Password'
              value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
          </div>

          <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-lg mt-3 cursor-pointer hover:scale-105 transition-all'> Submit </button>
        </form>
      }


    </div>
  )
}

export default ResetPassword