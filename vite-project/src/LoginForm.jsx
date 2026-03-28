import React, { useState } from 'react'
import SignUp from './SignUp';
import LoginContent from './LoginContent';
import { setItem } from './util/LocalStorage';
// import LoginContent from './LoginContent'

const LoginForm = () => {
    const [isLogin, SetIsLogin] = useState(true);

    const handleData = (userdata) => {
      setItem('user', userdata);
    }

  return (
    <div className='container'>
      <div className='form-container'>
        <div className='form-toggle'>
            <button className={isLogin ? 'active' : " "} onClick={() => SetIsLogin(true)}>Login</button>
            <button className={!isLogin ? 'active' : " "} onClick={() => SetIsLogin(false)}>signup</button>
        </div>

        {isLogin ? (
          <LoginContent SetIsLogin = {SetIsLogin}/>
        ) : (
          <SignUp SetIsLogin = {SetIsLogin}/>
        )}

      </div>
    </div>
  )
}

export default LoginForm
