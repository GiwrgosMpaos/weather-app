/* eslint-disable no-unused-vars */
import {React, useState} from "react";
import SearchIcon from '@mui/icons-material/Search';

function SearchBar(props) {

    const [input,setInput] = useState("");

    function handleInput(e) {
        setInput(e.target.value);
    }

    function handleSubmit(e) {

        console.log(input);

        props.onSearch(input);
    }

    function handleKey(e) {

        if(e.key == "Enter") {
            props.onSearch(input);
        }
    }

    return (<div className="search-card">

      <input 
      className="search-input"
      type="text" 
      placeholder="City Name.." 
      value={input} 
      onChange={handleInput}
      onKeyDown={handleKey}
      name="search" 
      autoFocus
      />

      <button className="search-button" onClick={handleSubmit} type="submit"><SearchIcon/></button>
    </div>);
}

export default SearchBar;