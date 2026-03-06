import { Link } from "react-router"
export default function TopNav(){
    return(
        <nav className="hidden sm:flex gap-2 justify-center bg-zinc-700 text-zinc-100 px-2 py-3">
            <Link to="home">Home</Link>
            <Link to="carts">Carts</Link>
            <Link to="comments">Comments</Link>
            <Link to="posts">Posts</Link>
            <Link to="products">Products</Link>
            <Link to="quotes">Quotes</Link>
            <Link to="recipes">Recipes</Link>
            <Link to="todos">Todos</Link>
        </nav>
    )
}