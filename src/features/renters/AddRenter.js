



import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux';
import { addRecipy } from './recipiesSlice';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const AddRenter = () => {

const currentUser = useSelector(state=>state.users.loggedInUser);
const recs = useSelector(state=>state.recipies.recipies);
const dispatch  = useDispatch();



const [recipy,setRecipy] = useState({
        id:1,
        name:"",
        desc:"",
        level:"",
        time:"",
        category:"",
        ingredients:[],
        instructions:"",
        img:"aa.jpg",
        userId:0 ,
        author:""  ,
        love:false
    });
            
const [ingredient,setIngredient] = useState([]);
const [ingredientvalue,setIngredientvalue] = useState("");



const onInputChange = (name, value) => {

    const oldRecipy = {...recipy};
   
    oldRecipy[name] = typeof(value) == Number? Number(value): value;
     setRecipy(oldRecipy);
}
const saveRecipy = () => {


if(currentUser === null) {alert("לא ניתן לשמור כרגע מתכונים");return;}

const newRec = {...recipy};
// newRec.id = recs.length+1;
newRec.userId = currentUser.id;
newRec.author = currentUser.username;
newRec.ingredients = ingredient;


axios.post('http://localhost:8000/addRec',newRec).then(res =>{

var newUserId = res.data.insertedId;
newRec.id = newUserId;

dispatch(addRecipy(newRec));
})



}
const addIngred = ()=>{

const modIngredient = [...ingredient];
modIngredient.push(ingredientvalue);
setIngredient(modIngredient);

}

    return (
        <div >
            <form className='addRenterForm'>
                <h1>הוספת שוכר חדש</h1>
                <label>שם השוכר </label>
                <input type="text" name="name" onChange={(e) =>{onInputChange(e.target.name,e.target.value)}}/>
                <label>כמה מילים על המתכון  </label>
                <input type="text" name="desc" onChange={(e) =>{onInputChange(e.target.name,e.target.value)}}/>
                <label>קטגוריה </label>
                <input type="text" name="category" placeholder='מאפים / קינוחים / מנה ראשונה' onChange={(e) =>{onInputChange(e.target.name,e.target.value)}}/>
                <label>מרכיבים </label>
                <div id="addIngredientForm">
                    <input type='text' name="ingredient"  placeholder='דוגמא: 2 כוסות קמח....' 
                    onChange={e=>{setIngredientvalue(e.target.value)}}/>
                    <button type="button" onClick={()=>{addIngred()}}>הוספת רכיב <FaPlus/></button>
                </div>
                <ul >
                   {ingredient.length == null? "הכנס רכיבים" :ingredient.map(ing=><li>{ing}</li>)}
                </ul>
                <label>זמן הכנה </label>
                <input type="text" name="time" placeholder='30 דקות' onChange={(e) =>{onInputChange(e.target.name,e.target.value)}}/>
                <label>רמת קושי </label>
                <input type="text" name="level" placeholder='קל / בינוני / קשה' onChange={(e) =>{onInputChange(e.target.name,e.target.value)}}/>
                <label>אופן  ההכנה </label>
                <textarea  name="instructions" placeholder='הקלידי את ההנחיות כאן...' onChange={(e) =>{onInputChange(e.target.name,e.target.value)}}/>
             <button type='button' onClick={()=>{saveRecipy();}}>add</button>
            </form>
        </div>
    )
}

export default AddRenter





