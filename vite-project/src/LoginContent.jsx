import React from 'react'
import './LoginContent.css'
import './App.css'


const LoginContent = ({SetIsLogin}) => {


  return (
    <div className='form'>
        <h2>Welcome back</h2>
        <input type="text" placeholder='Email address'/>
        <input type="text" placeholder='password'/>
        <a href="">Forgot Password?</a>  
        <button>Login</button>

        <div>
              <p>Not a Member? 
                <a href="#"
                  onClick={(e) => {
                    e.preventDefault();
                      SetIsLogin(false);
                  }}
                >
                SignUp now</a>
            </p>
        </div>


    </div>
  )
}

export default LoginContent
