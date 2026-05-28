


// import '../App';
// import { useState } from 'react';
import { FaClock } from 'react-icons/fa';
import { IoFastFoodOutline } from 'react-icons/io5';
import { SiLevelsdotfyi } from 'react-icons/si';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const Details = () => {

const param = useParams();
const recs = useSelector(state=>state.recipies.recipies);
const myNum = parseInt(param.num);
  return (
    <>
      {recs.map(r => {
        if ( r.id === myNum)
          return (
            <div className='recipy2' >
              <div className='recipiyHeader'>
              <h1 id="hhh">{r.name}</h1>
              </div>
              <h3>תאור</h3>
              <p>{r.desc}</p>
              <h3>קטגוריה</h3>
              <p>{r.category}</p>
              {/* <h3>דרגת קושי</h3>
              <p>{r.level}</p> */}
              <h3>שם היוצר/ת</h3>
              <p>{r.author}</p>

<div className="details">
                <p> {r.id}<IoFastFoodOutline /></p>
                <p> {r.time} <FaClock /></p>
                <p> {r.level} <SiLevelsdotfyi /></p>

            </div>


            </div>)
      })}

    </>


  );

}
export default Details;



