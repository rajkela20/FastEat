// src/components/Meal/MealSingle.jsx
import React from 'react';
import "./Meal.scss"; 
import { FaUtensilSpoon } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import { Link } from "react-router-dom";
import { BiChevronsRight } from "react-icons/bi";
import { AiOutlineCheckSquare } from 'react-icons/ai';
import { FaHeart, FaRegHeart } from 'react-icons/fa';


const MealSingle = ({meal, currentUser, isSaved, isSaving, handleToggleSave}) => {

  let tags = meal?.tags?.split(',');
  let instructions = meal?.instructions?.split('\r\n');
  instructions = instructions?.filter(instruction => instruction?.length > 1);

  const styles = {
      saveButton: {
        background: 'none', 
        border: 'none', 
        color: '#ff6f61', 
        cursor: 'pointer', 
        padding: '0', 
        marginLeft: '15px', 
        display: 'inline-flex', 
        alignItems: 'center', 
        verticalAlign: 'middle' 
      },
      
      disabledSaveButton: {
        cursor: 'not-allowed',
        opacity: 0.6
      },
     
      titleContainer: {
          display: 'flex',
          alignItems: 'center', 
          marginBottom: '15px', 
          flexWrap: 'wrap' 
      },
      titleStyle: {
          margin: '0',
          marginRight: 'auto' 
                               
      }
  };

  return (
    <div className='section-wrapper'>
      <div className='container'>
        {/* --- Breadcrumb --- */}
        <div className='breadcrumb bg-orange text-white'>
          <ul className='flex align-center my-2'>
            <li className='breadcrumb-item'> <Link to = "/" className='flex align-center'> <AiFillHome size = {22} /> </Link> </li>
            <li className='flex align-center mx-1'> <BiChevronsRight size = {23} /> </li>
            <li className='breadcrumb-item flex'> <span className='fs-15 fw-5 text-uppercase'>{meal?.title}</span> </li>
          </ul>
        </div>

        <div className='sc-title'>Meal Details</div>
        <section className='sc-details bg-white'>
          <div className='details-head grid'>
            <div className='details-img'>
              <img src = {meal?.thumbnail} alt = {meal?.title || 'Meal image'} className='img-cover' />
            </div>

            <div className='details-intro'>
              <div style={styles.titleContainer}>
                  <h3 className='title text-orange' style={styles.titleStyle}>{meal?.title}</h3>
                  {currentUser && ( 
                    <button
                      onClick={handleToggleSave} 
                      disabled={isSaving}     
                      className="btn-save-recipe-inline" 
                      style={isSaving ? {...styles.saveButton, ...styles.disabledSaveButton} : styles.saveButton} 
                      title={isSaved ? "Remove from Favorites" : "Save to Favorites"} 
                    >
                      
                      {isSaving ? '...' : (isSaved ? <FaHeart size={24} color="red" /> : <FaRegHeart size={24} />)}
                    </button>
                  )}
                  
              </div>
               <div className='py-4'>
                 <div className='category flex align-center'>
                   <span className='text-uppercase fw-8 ls-1 my-1'>category:  </span>
                   <span className='text-uppercase ls-2'>{ meal?.category }</span>
                 </div>
                 <div className='source flex align-center'>
                   <span className='fw-7'>Source:  </span>
                  
                   <a href = {meal?.source} target="_blank" rel="noopener noreferrer">
                      {meal?.source ? (meal.source.length > 40 ? meal.source.substring(0, 40) + "..." : meal.source) : "Not found" }
                   </a>
                 </div>
               </div>
               {/* Tags */}
               { meal?.tags && meal.tags.length > 0 && ( 
                   <div className='tags flex align-start flex-wrap'>
                     <h6 className='fs-16'>Tags:</h6>
                     <ul className='flex align-center flex-wrap'>
                         { tags?.map((tag, idx) => tag && <li key = {idx} className = "fs-14">{tag.trim()}</li>) }
                     </ul>
                   </div>
               )}
               {/* Ingredients */}
               { meal?.ingredients && meal.ingredients.length > 0 && ( 
                   <div className='ingredients my-5 px-3 py-3'>
                     <h6 className='fs-16 text-white'>Ingredients</h6>
                     <ul className='grid'>
                         { meal.ingredients.map((ingredient, idx) => (
                           <li key = {idx} className = "flex align-center">
                             <span className='li-dot'>{idx + 1}</span>
                             <span className='text-capitalize text-white fs-15'>{ingredient}</span>
                           </li>
                         )) }
                     </ul>
                   </div>
               )}
            </div>
          </div>

          <div className='details-body'>
             {/* Measures */}
             { meal?.measures && meal.measures.length > 0 && ( 
                 <div className='measures my-4'>
                   <h6 className='fs-16'>Measure:</h6>
                   <ul className='grid'>
                       { meal.measures.map((measure, idx) => (
                         <li key = {idx} className = "fs-14 flex align-end">
                           <span className='li-icon fs-12 text-orange'> <FaUtensilSpoon /> </span>
                           <span className='li-text fs-15 fw-6 op-09'>{measure}</span>
                         </li>
                       )) }
                   </ul>
                 </div>
             )}
             {/* Instructions */}
             { instructions && instructions.length > 0 && ( 
                 <div className='instructions my-4'>
                   <h6 className='fs-16'>Instructions:</h6>
                   <ul className='grid'>
                       { instructions.map((instruction, idx) => (
                         <li key = {idx} className = "fs-14">
                           <AiOutlineCheckSquare size = {18} className = "text-orange li-icon" />
                           <span className='li-text fs-16 fw-5 op-09'>{instruction}</span>
                         </li>
                       )) }
                   </ul>
                 </div>
             )}
           </div>
        </section>
      </div>
    </div>
  );
}

export default MealSingle;