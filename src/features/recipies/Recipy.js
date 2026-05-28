import React, { useEffect, useState } from 'react'
import { FaClock, FaHeart, FaRegHeart, FaTwitter } from "react-icons/fa"
import { FaRegUser, FaUser } from 'react-icons/fa6'
import { IoFastFoodOutline } from 'react-icons/io5'
import { PiCookingPot } from 'react-icons/pi'
import { SiLevelsdotfyi } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { addFavoriteRec } from '../users/usersSlice'
import { useDispatch, useSelector } from 'react-redux'




const Recipy = ({id,author,name,img,level,time,numOfProducts}) => {

const dispatch  = useDispatch();

const currentUser = useSelector(state=>state.users.loggedInUser);
const [love,setLove] = useState(0);


useEffect(() => {

const i=currentUser.liks.find(l=>l == id)
if(i != null)
setLove(1);

},[])

const iLoveIt = (id) =>{

setLove(1);
dispatch(addFavoriteRec(id));
}
    return (
        <div className='recipy'>

            <div className='recipiyHeader'>
                <p class="author" id="hhhh">  <span><FaUser /></span > {author} </p>
                <hr />
                <button type='button' id="zz" style={{color:love==1?"red":"gray"} } onClick={()=>{iLoveIt(id)}}><FaRegHeart /></button>

            </div>


            <img src={"/images/recipies/" +img}/>


            <h1 >{name}</h1>


            <div className="details">
                <p> {id}<IoFastFoodOutline /></p>
                <p> {time} <FaClock /></p>
                <p> {level} <SiLevelsdotfyi /></p>

            </div>

            <Link to = {`/details/${id}`} id="det">לפרטים</Link>

        </div>
    )
}

export default Recipy