import {Routes, Route} from 'react-router';
import Carts from './Carts';
import Comments from './Comments';
import Posts from './Posts';
import Products from './Products';
import Quotes from './Quotes';
import Recipes from './Recipes';
import Todos from './Todos';
import Home from './Home';




export default function Pages(){
    return(
       <Routes>
        <Route path='Home' element={<Home/>}/>
        <Route path='Carts' element={<Carts/>} />
        <Route path='Comments' element={<Comments/>} />
        <Route path='Posts' element={<Posts/>} />
        <Route path='Products' element={<Products/>}/>
        <Route path='Quotes' element={<Quotes/>}/>
        <Route path='Recipes' element={<Recipes/>}/>
        <Route path='Todos' element={<Todos/>}/>
        </Routes>
    )
}