import { BrowserRouter , Routes , Route, Navigate, useNavigate } from "react-router-dom";
import About from "./page/about";
import Home from "./page/home";
import NotFound from "./page/notfound";
import Navbar from "./navbar";
import { useEffect, useState } from "react";

export default function Products()
{
    let PAGE_SIZE=33;
    let[hotel , sethotels]=useState([])
    let [total,settotal]=useState(0);
    let [current,setcurrent]=useState(0);
    let url=`https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${current*PAGE_SIZE}`
   async function dataFetch()
    {
        let res= await fetch(url)
        let hotelData= await res.json()
        settotal(hotelData.count)
        
        sethotels(hotelData.data)

    }
    useEffect(()=>{
        dataFetch();
    },[current])
    console.log(hotel)
    let noofpages=Math.ceil(total/PAGE_SIZE)

    console.log(noofpages);

    let start=current*PAGE_SIZE;
    let end=start+PAGE_SIZE;
    

    return(
        <>
        <div style={{display:"flex",flexDirection:"column",gap:"30px"}}>
            {
                hotel.map((el)=>(
                    <Hotels id={el.id} name={el.name} thumbnail={el.thumbnail} price={el.price} rating={el.rating} location={el.location} des={el.description}/>
                )
            )
            }
        </div>
       
        <div style={{ marginTop: "20px" }}>
  <button
    disabled={current === 0}
    onClick={() => setcurrent(current - 1)}
  >
    Previous
  </button>

  {[...Array(noofpages).keys()].map((el) => (
    <button
      key={el}
      onClick={() => setcurrent(el)}
      style={{
        margin: "5px",
        backgroundColor: current === el ? "blue" : "white",
        color: current === el ? "white" : "black",
      }}
    >
      {el + 1}
    </button>
  ))}

  <button
    disabled={current === noofpages - 1}
    onClick={() => setcurrent(current + 1)}
  >
    Next
  </button>
</div>
        </>
    )
}
export function Hotels({id,name,location,thumbnail,price,rating,des})
{
    let navigate= useNavigate()
    return(
        <>
        <div style={{display:"flex",gap:"20px",border:"2px solid white",padding:"10px 15px",borderRadius:"30px"}}>
            <div onClick={()=>{
                navigate(`/hotel/${id}`)
            }}>
                <img width="300px" height="250px" src={thumbnail} alt="" />
            </div>
            <div style={{display:"flex" ,flexDirection:"column",textAlign:"left",gap:"20px"}}>
                <h2 style={{color:"blue"}} onClick={()=>{
                navigate(`/hotel/${id}`)
            }}>{name}
                </h2>
                <p  onClick={()=>{
                navigate(`/hotel/${id}`)
            }}>{des.slice(0,200)}....</p>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                    <p>Location:{location}</p>
                    <p>Rating:{rating}</p>
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                    <p>Price:{price}</p>
                    <button>Move to wishlist</button>
                </div>
            </div>
        </div>
        </>
    )
}