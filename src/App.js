// // import logo from './logo.svg';
// import { employedata } from './components/Employmentdata';
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
// import { useEffect, useState } from 'react';
// import { clear } from '@testing-library/user-event/dist/clear';
function App() {
   return(
     <>
    <Login/>
    {/* <Signup/> */}
    </>
   )
//  const [data, setData] = useState([]);
//  const[firstname , setfistName] = useState("");
//   const[lastname , setlastName] = useState("");
//   const[age , setAge] = useState(0);
//   const[id , setId] = useState(0);
//   const[isedit , setisEdit] = useState(false);
//   useEffect(() => {
//     setData(employedata)

//   }, [])

//   const handledit = (id) => {

//     const dt = data.filter(items => items.id === id);
//     if (dt !== undefined){
//       setId(id);
//       setfistName(dt[0].firstname)
//       setlastName(dt[0].lastname)
//       setAge(dt[0].age)
//       setisEdit(true)
//     }
//   }
//   const handledelete = (id) => {
//     if (id > 0) {
//       if (window.confirm("are you sure to delete htis item")) {
//         const dt = data.filter(items => items.id !== id);
//         setData(dt)
//       }
//     }
//   }


//   const handlesave = (e) => {
//     let error = "";
//     if(firstname === "")
//       // error += "firstname is required";
//       if(lastname === "")
//         // error += "lastname is required";
//         if(age === 0)
//           error = "filed  the details first";

//         if(error === ""){
//     e.preventDefault();

//     const dt = [...data];
//     const newobject = {
//       id : employedata.length + 1,
//       firstname : firstname,
//       lastname : lastname,
//       age : age,
//     }
//     dt.push(newobject);
//     setData(dt);
//   }else {
//     alert (error)
//   }

//   }
//   const handleupdate = () =>{
//     const index = data.map((items)=>{
//       return items.id
//     }). indexOf(id);
//     const dt = [...data];
//     dt[index].firstname = firstname;
//     dt[index].lastname = lastname;
//     dt[index]. age = age; 
//     setData(dt);
//     handleclear();
//   }
//   const handleclear = () => {
//     setfistName("");
//     setlastName("");
//     setAge(0);
//     setId(0);
//     setisEdit(false)
//   }
//   return (
//     <div className='app'>
//       <div style={{display:"flex", justifyContent:"center" , gap : "20px" , padding: "25px"}}>
//         <div>
//           <label>
//             firstname : 
//             <input type="text" placeholder="firstname" onChange={(e) => [setfistName(e.target.value)]} value={firstname}/>
//           </label>
//         </div>
//         <div>
//           <label>
//             lastname :
//             <input typw="text" placeholder='enter the lastname here ' onChange={(e)=>{setlastName(e.target.value)}} value={lastname}/>
//           </label>
//         </div>
//         <div>
//           <label>
//             age :
//             <input type="text" placeholder='enter the age here' onChange={(e)=> {setAge(e.target.value)}} value={age} />
//           </label>
//         </div>

//         <div style={{display:"flex", gap: "10px"}}>
//           {
//             !isedit ? 
//             <button className='btn btn-primary' onClick={(e) => { handlesave(e) }}>save</button>
//             :
//              <button className='btn btn-primary' onClick={() => { handleupdate() }}>update</button>
//           }
           
         
//           <button className='btn btn-danger' onClick={() => { handleclear() }}>clear</button>
          
//         </div>
//       </div>
//       <table className='table table-hover' >
//         <thead>
//           <tr>
//             <td>sr.no</td>
//             <td>id</td>
//             <td>firstname</td>
//             <td>lastname</td>
//             <td>age</td>
//             <td>button</td>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((items, index) => {
//             return (
//               <tr key={index}>
//                 <td >{index + 1}</td>
//                 <td>{items.id}</td>
//                 <td>{items.firstname}</td>
//                 <td>{items.lastname}</td>
//                 <td>{items.age}</td>
//                 <td style={{ display: "flex", gap: "10px" }}>
//                   <button className='btn btn-primary' onClick={() => { handledit(items.id) }}>Edit</button>
//                   <button className='btn btn-danger' onClick={() => { handledelete(items.id) }}>delete</button>
//                 </td>
//               </tr>
//             )
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
 
}

export default App;
