import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { onUserLoggedIn,onUserLoggedOut,addFavoriteRec,onUserRegister } from './usersSlice';
const OldRegister = () => {



const users = useSelector((state)=>state.users.users);
const dispatch = useDispatch();
const Navigate = useNavigate();
const [userEmail,setUserEmail] = useState("");
const [userPassword,setUserPassword] = useState("");
const [userName,setUserName] = useState("");

const onEmailChange = (e)=>setUserEmail(e.target.value);
const onPasswordChange = (e)=>setUserPassword(e.target.value);
const onUserNameChange = (e)=>setUserName(e.target.value);

const onRegister = () => {

const user = users.find(u=> u.email === userEmail)

if(user !== undefined)
  alert("האמייל שהזנת כבר קיים במערכת");
else
{
alert("נרשמת בהצלחה!")

const newuser = {id:users.length+1,
       username:userName,
       email:userEmail,
      password:userPassword,
      liks:[]
       };

dispatch(onUserRegister(newuser));
// dispatch(onUserLoggedIn(user));
Navigate('/user-profile');
}
}







    return (
        <div>
            <form>
                <h1>הרשמה</h1>
                <label>שם משתמש</label>
                <input type="text" name="username" onChange={onUserNameChange}/>
                <label>אימייל </label>
                <input type="email" name="email" onChange={onEmailChange}/>
                <label>סיסמא </label>
                <input type="password" name="pasword" onChange={onPasswordChange}/>
                <Link to="/login">למעבר להתחברות</Link>
                <button type="button" onClick={()=>{onRegister()}}>הרשם</button>
            </form>

        </div>

    )
}

export default OldRegister