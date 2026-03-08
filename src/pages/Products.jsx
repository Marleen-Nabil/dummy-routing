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
                    <div key={item.id} className="relative rounded-md text-zinc-100 bg-zinc-500">
                        <div>{item.brand}</div>
                        <div>{item.category}</div>
                        <div>{item.description}</div>
                        <div><img src={item.thumbnail} alt="" /></div>
                    </div>
                ))}
            </div>
        </div>
    )
}