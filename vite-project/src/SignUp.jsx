import React, { useState } from 'react'
import LoginContent from './LoginContent'
import { getItem, setItem } from './util/LocalStorage';

const SignUp = ({ SetIsLogin }) => {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  const handleData = (e) => {
    e.preventDefault();

    
    const allUsers = Array.isArray(getItem('users')) ? getItem('users') : []; 

    const existingUser = allUsers.some(user => user.userEmail === email);


    if(existingUser){
      alert("Already a member! login now");
      SetIsLogin(true);
      return;
    }

    if(FormValidationError.length === 0 && username && email){ 
        const userdata = {
        name: username,
        userEmail: email,
        userPassword: password,
        loginDate: new Date().toLocaleDateString()
      }

      const updateUsers = [...allUsers, userdata];
      setItem('users', updateUsers);

      alert("Registration succesful!");
      SetIsLogin(true);
    } 
    else {
      alert("please fix the errors before signing up!!");
    }


  };

  const FormValidationError = [];
  if(password.length > 0 && password.length < 10){
    FormValidationError.push("Password must be at least 10 characters long");
  }
  if(password.length > 24){
    FormValidationError.push("Password must be at most 24 characters long");
  }
  if(password.trim().length === 0){
    FormValidationError.push("Password must not be empty");
  }
  if(password.length > 0 && !/\d/.test(password)){
    FormValidationError.push("Password must contain at least one number");
  }
  if(password.length > 0 && !/[A-Z]/.test(password)){
    FormValidationError.push("Password must contain at least one uppercase letter");
  }
  if(password.length > 0 && !/[a-z]/.test(password)){
    FormValidationError.push("Password must contain at least one lowercase letter");
  }
  if(email.length>0 && !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)){
    FormValidationError.push("Please enter a valid gmail address")
  }
  if(email.trim().length === 0){
    FormValidationError.push("Email must not be empty");
  }


   

  return (
    <div className='form'>
        <h2>New here? SignUp</h2>
        <input type="text"  placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)}/>


        <input type="text" placeholder='Email address' value={email} onChange={(e) => setEmail(e.target.value)}/>


        <input type="password" placeholder='Set password' value={password} onChange={(e) => setPassword(e.target.value)}/>

        {FormValidationError.length > 0 && (
          <div className="error-box">
    
            {FormValidationError.map(function(errorMessage, position) {
              return <p key={position}>{errorMessage}</p>;
            })}
          </div>
        )}
        
        
        <button onClick={handleData}>SignUp</button>

        

        <p>Already a Member? 
          <a href="#"
            onClick={(e) => {
              e.preventDefault();
              SetIsLogin(true);
            }}
          >
            Login now
          </a>
        </p>

    </div>
  )
}

export default SignUp
