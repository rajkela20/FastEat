// src/components/Header/SearchForm.js
import React, { useState } from 'react'; 
import "./Header.scss"; 
import { BsSearch } from "react-icons/bs";
import { useMealContext } from '../../context/mealContext';
import { useNavigate } from 'react-router-dom';
import { startFetchMealsBySearch } from '../../actions/mealsActions';

const SearchForm = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const { dispatch } = useMealContext(); 

  const handleSearchTerm = (e) => {
    e.preventDefault();
    const cleanedValue = e.target.value.replace(/[^\w\s]/gi, "");
    if (cleanedValue.length !== 0) {
      setSearchTerm(e.target.value);
    } else {
      // --- setErrorMsg(...) ---
      // console.log 
      // console.log("Invalid search term entered");
    }
  };

  const handleSearchResult = (e) => {
    e.preventDefault();
    if (searchTerm.trim() === "") {
      return; 
    }
    navigate("/");
    console.log("SEARCHING FOR:", searchTerm);
    startFetchMealsBySearch(dispatch, searchTerm);
  };

  return (
    <form className='search-form flex align-center' onSubmit={handleSearchResult}>
      <input
        type="text"
        className='form-control-input text-dark-gray fs-15'
        placeholder='Search recipes here ...'
        value={searchTerm} 
        onChange={handleSearchTerm}
      />
      <button type="submit" className='form-submit-btn text-white text-uppercase fs-14'>
        <BsSearch className='btn-icon' size={20} />
      </button>
    </form>
  );
}

export default SearchForm;