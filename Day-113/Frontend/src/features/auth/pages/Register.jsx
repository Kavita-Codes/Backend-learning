import React, { useState } from 'react'
import "../style/register.scss"
import FormGroup from '../components/FormGroup'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
  const [username,setUsername] = useState("")
  const[email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const navigate = useNavigate()
  const { loading,handleRegister } = useAuth();

  async function handleSubmit(e){
   e.preventDefault()
   await handleRegister({username,email,password})
   navigate("/")
  }

  return (
   <main className="register-page">
      <div className="form-container">
        <h1>Create Account</h1>
        <form onSubmit={handleSubmit}>
          <FormGroup
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          label="Name" type="text" placeholder="Enter your name" />
          <FormGroup 
           value={email}
          onChange={(e)=>setEmail(e.target.value)}
          label="Email" type="email" placeholder="Enter your email" />
          <FormGroup 
           value={password}
          onChange={(e)=>setPassword(e.target.value)}
          label="Password" type="password" placeholder="Enter your password" />
          <button className="button">Register</button>
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </main>
  )
}

export default Register
