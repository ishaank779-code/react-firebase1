import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import {app} from "../Firebase";
import { useNavigate } from 'react-router-dom';
function Signup(){

const [email,setEmail] = useState('');
const [password ,setPassword] = useState('');

 const navigate = useNavigate();
    const submithandler =(event)=>{
        event.preventDefault()
        const auth = getAuth(app)
        createUserWithEmailAndPassword(auth,email,password)
        .then(res=>{
            console.log(res.user)
            navigate("/login");

        })
        .catch(err=>{
            console.log(err)
        })

    }
   
           
   return(
    
        <div>
             <h1>
        Signup
    </h1>
    <form onSubmit={submithandler}>
       
    <input onChange={(e)=> {setEmail(e.target.value)}} type="email" placeholder="enter the email"></input><br/>
    <input onChange={(e)=> {setPassword(e.target.value)}} type="password" placeholder="enter the password" ></input><br/>
    <button type="submit" >submit</button>

    </form>
    <br></br>
   
        </div>

   )
}
export default Signup;