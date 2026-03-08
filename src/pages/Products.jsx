import PageTitle from "../components/atoms/PageTitle";
const api='https://dummyjson.com/products';
const response= await fetch(api);
const data = await response.json();
console.log('data',data);
const {products:items}= data;
console.log('items', items);
export default function Products (){
    return(
        <div>
            <PageTitle title="Products List"/>
            <div className="flex flex-wrap items-center justify-center gap-4">
                {items?.map(item =>(
                    <div key={item.id} className="relative rounded-md text-zinc-100 bg-zinc-500 max-w-100">
                        <div className="border-b-3 border-amber-300 font-bold text-center text-2xl ">{item.brand}</div>
                        <div className="p-2 font-semibold text-xl underline decoration-solid">{item.category}</div>
                        <div className="flex justify-center "><img src={item.thumbnail} alt="" /></div>
                        <div className="text-lg p-2">{item.description}</div>
                        
                    </div>
                ))}
            </div>
        </div>
    )
}