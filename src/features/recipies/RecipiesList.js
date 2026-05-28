import React, { useEffect, useState } from 'react'
import Recipy from './Recipy'
import { useDispatch, useSelector } from 'react-redux';
import { setRecipy } from './recipiesSlice';
import axios from 'axios';
const RecipiesList = () => {

const recipies = useSelector((state)=>state.recipies.recipies);
const [filteredRecipes,setFilteredRecipes] = useState([]);
const dispatch  = useDispatch();


useEffect(() => {

axios.get('http://localhost:8000/allrec').then(res =>{
var arr = res.data;
dispatch(setRecipy(arr));
setFilteredRecipes(arr);
})

},[])

const filterRecipes = (searchText) =>{

const newArr = recipies.filter(r=> r.name.includes(searchText))
setFilteredRecipes(newArr);

}


    return (
        <div>
            <h1>נבחרת המתכונים שלנו</h1>
            <div id="search">
    <input id='search' placeholder={"הקלד את מה שאתה רוצה לחפש..."} onChange={(e) =>{filterRecipes(e.target.value);}}/>
            </div>
            <div className='recipiesList'>
                {/* <Recipy />
                <Recipy />
                <Recipy />
                <Recipy />
                <Recipy /> */}
{/* //author,name,img,level,time,numOfProducts */}
                {filteredRecipes.map(r=><Recipy id={r.id} author={r.author} name={r.name} img={r.img}
                level={r.level} time={r.time} numOfProducts={r.ingredients.length}
                
                />)}

            </div>
        </div>
    )
}

export default RecipiesList