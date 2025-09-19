import React, { useEffect } from 'react'

const FetchApi = () => {

    const getData = async() =>{
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await response.json();
            console.log(data);
        }catch(err){
            console.log(err);
        }
    }

    useEffect(()=>{
        getData()
    },[]);
    
    return(
        <div>FetchApi</div>
    )
}

export default FetchApi