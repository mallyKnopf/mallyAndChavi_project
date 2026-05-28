import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { onUserLoggedIn,onUserLoggedOut,addFavoriteRec } from './usersSlice';
import axios from 'axios';

const Login = () => {
const users = useSelector((state)=>state.users.users);
const dispatch = useDispatch();
const navigate = useNavigate();
const [userEmail,setUserEmail] = useState("");
const [userPassword,setUserPassword] = useState("");


const onEmailChange = (e)=>setUserEmail(e.target.value);
const onPasswordChange = (e)=>setUserPassword(e.target.value);
const onLogin = () => {
var uuser={email:userEmail,password:userPassword}
console.log(uuser);

axios.post('http://localhost:8000/login',uuser).then(res=>{
 const user= res.data.user
if(user === undefined)
  alert("אחד הפרטים שהזנת שגוי, בדוק שוב בבקשה");
else
{
alert("התחברת בהצלחה!")
dispatch(onUserLoggedIn(user));

navigate('/user-profile');
}
})


 //= users.find(u=> u.email === userEmail && u.password === userPassword)


}


  return (

    <div>
      <form>
        <h1>התחברות</h1>
        <label>אימייל </label>
        <input type="email" name="email" onChange={onEmailChange}  />
        <label>סיסמא </label>
        <input type="password" name="pasword" onChange={onPasswordChange}/>
        <Link to="/register">למעבר להרשמה</Link>
        <button type="button" onClick={()=>{onLogin();}}>התחבר</button>
      </form>
    </div>
  )
}

export default Login