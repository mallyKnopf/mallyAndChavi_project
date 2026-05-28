import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
// import { useNavigate, useNavigation } from 'react-router-dom';
import Recipy from '../recipies/Recipy';
import { setRecipy } from '../recipies/recipiesSlice';
import axios from 'axios';

const UserProfile = () => {

const user = useSelector(state=>state.users.loggedInUser);
const recipies = useSelector(state=>state.recipies.recipies);


const [userRecipies,setUserRecipies] = useState([]);
const [likeRecipies,setLikeRecipies] = useState([]);

useEffect(()=>{

const myRec = [];
for (let i = 0; i < user?.liks?.length; i++) {
  const rec = recipies.find(r=>r.id === user?.liks[i])
  myRec.push(rec);
}
const usersRec = recipies.filter(r=>r.userId === user.id)

setUserRecipies(usersRec);

setLikeRecipies(myRec);

},[user.liks])




  return (
    <div>

       {user != null && <h1>שלום לך - {user?.username}</h1>}

<div>
<h2> המתכונים שיצרת</h2>

<div style={{display:'flex',margin:'10px'}}>
  {/* id,author,name,img,level,time,numOfProducts */}
{userRecipies?.map(r=><Recipy author={r?.author} name={r?.name} img={r?.img}
                level={r?.level} time={r?.time} numOfProducts={r?.ingredients.length}/>)}


</div>

<h2> המתכונים שאהבת</h2>

<div style={{display:'flex'}}>
{likeRecipies?.map(r=><Recipy author={r?.author} name={r?.name} img={r?.img}
                level={r?.level} time={r?.time} numOfProducts={r?.ingredients.length}/>)}


</div>


</div>

    </div>
  )
}

export default UserProfile