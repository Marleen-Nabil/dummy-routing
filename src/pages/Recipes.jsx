import PageTitle from "../components/atoms/PageTitle";
const api ='https://dummyjson.com/recipes';
const response = await fetch(api);
const data = await response.json();
console.log('data', data);
const {recipes:items}=data;
console.log('items', items);
export default function Recipes(){
    <div>
        <PageTitle title="Recipes List"/>
        <div className="flex flex-wrap items-center justify-center gap-3">
            {items?.map(item =>(
                <div key={item.id} className="relative bg-amber-600 border-2 text-zinc-200 max-w-75">
                    <div>{item.name}</div>
                    <div><img src={item.image} alt="" /></div>
                    <div></div>
                </div>
            ))}
        </div>
    </div>
};