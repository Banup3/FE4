import React,{useState,useEffect} from 'react';
import usedebounce from '../hooks/usedebounce';

const SearchInput =() =>{
    const [searchTerm,setsearcTerm] =useState([]);
    const [searchResults,setSearchResults] =useState([]);
    const [loading,setLoading] =useState(false);

    const debouncedSearchTerm =usedebounce(searchTerm,500);

    useEffect(()=>{
        if(debouncedSearchTerm){
            setLoading(true);
            fetch('https://dummyjson.com/products/search?q=${debouncedSearchTerm}')
            .then(res => res.json())
            .then(data=>{
                setSearchResults(data.products);
                setLoading(false);
            })
            .catch(error =>{
                console.error("Error",error);
                setLoading(false);
            });

        }else {
            setSearchResults([]);
        }
    },[debouncedSearchTerm]);
    const handleChange=(event)=>{
        setsearcTerm(event.target.value);
    };
    return(
        <div>
            <input type='text' placeholder='enter products' value={searchTerm} onChange={handleChange} />
            {loading && <p>loading..</p>}
            {!loading && searchResults.length > 0 && (
                <ul>
                    {searchResults.map(product =>(
                        <li key={product.id} >{product.title}</li>
                    ))}
                </ul>
            )}
            {!loading && searchResults.length ===0 &&searchTerm &&debouncedSearchTerm &&(
                <p>no results for{debouncedSearchTerm}</p>
            )}
        </div>
    );
};
export default SearchInput;