import { useEffect, useState } from "react";
import {Link, useParams} from "react-router";
export default function Cart(){
  const [thumbnail, setThumbnail]=useState();
  const [cart, setCart]=useState(null);
  const [error, setError]=useState(false);
  console.log ('cart', cart);
    const {id} = useParams();
    const api = `https://dummyjson.com/carts/${id}`;
    console.log ('id',id);
    console.log ('api', api);
console.log('before using useEffect');
    useEffect (() =>{
        console.log ('use useEffect')
        getCart()
    },[]);
    console.log('after using useEffect');
    
  const getCart = async () => { try {
    const response = await fetch (api);
    console.log ('response', response);
    const data = await response.json();
    setCart(data);
    console.log ('data'. data);
    if(response.status === 404) return setError (`The cart with ${id} was not found`);
  }catch(e){

    setError('Cart was not found');
  }finally{

  }

  }
  if (error)return (
    <div>
        <h2>error:{error}</h2>
    </div>
  )

    return(
        <div>
            <nav>
                <ul>
                    <li><Link to="/" className="hover: text-blue-700">Home</Link></li>
                    <li><span>/</span></li>
                    <li><Link to="/carts" className="hover: text-blue-700">Carts</Link></li>
                    <li><span>/</span></li>
                    <li className="text-green-950 font-bold">{cart.title}</li>
                </ul>
            </nav>
            {/* <div><img src={cart.thumbnail} alt="" /></div> */}

        </div>
    )
}