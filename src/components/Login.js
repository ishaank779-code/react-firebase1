import { useState } from "react";
import { getAuth, signInWithEmailAndPassword , signInWithPopup , GoogleAuthProvider , FacebookAuthProvider , TwitterAuthProvider ,GithubAuthProvider} from "firebase/auth";
import {app} from "../Firebase";
import { useNavigate } from 'react-router-dom';




function Login(){
    const [email, setEmail] = useState('');
const [password ,setPassword] = useState('');
const navigate = useNavigate();
const handlesubmit = (event)=>{
    event.preventDefault();
       const auth = getAuth(app)
     signInWithEmailAndPassword(auth , email , password)
       .then(userData => {
          console.log(userData.user)
          navigate("/Signup");
       })
       .catch(err => {
        console.log(err)
       })
       
       
}
 const loginwithgoogle =  ()=>{
        const auth = getAuth(app)
        const provider = new GoogleAuthProvider
        signInWithPopup(auth,provider)
        .then((result )=> {
            console.log(result)
        })
        .catch(err => {
            console.log(err)
        })
    }
    const loginwithtwitter =()=>{
        const auth = getAuth(app)
        const provider = new TwitterAuthProvider
        signInWithPopup(auth,provider)
        .then((result)=>{
            console.log(result)
        })
        .catch(err =>{
            console.log(err)
        })
    }
    const Loginwithfacebook =()=>{
       const auth = getAuth(app)
       const provider = new FacebookAuthProvider
       signInWithPopup (auth , provider)
       .then((result)=>{
        console.log(result)
        navigate('./Dashboard')
       })
       .catch(err => {
        console.log(err)
       })


    }
     const loginwithgithub =()=>{
        const auth = getAuth(app)
        const provider = new GithubAuthProvider
        signInWithPopup(auth,provider)
        .then((result)=>{
            console.log(result)
        })
        .catch(err =>{
            console.log(err)
        })
    }
    return(
        <>
         <h1>login</h1>
  <form onSubmit={handlesubmit} >
    <input onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder="the the email"></input>
    <input onChange={(e)=>{setPassword(e.target.value)}}type="password" placeholder="enter the password"></input>
    <button  type="submit" >Login</button>
  </form>
  <br/>
   <button type="button" onClick={loginwithgoogle} >login with google</button>
   <button type="button" onClick={Loginwithfacebook}>Login with facebook</button>
   <button type="button" onClick={loginwithtwitter}>Login with twitter</button>
    <button type="button" onClick={loginwithgithub}>Login with Github</button>
        </>
    )
}
export default Login;