import PageTitle from "../components/atoms/PageTitle";
const api='https://dummyjson.com/quotes';
const response= await fetch(api);
const data=await response.json();
console.log('data', data);
const {quotes:items}=data;
console.log('items', items);
export default function Quotes(){
    return(
        <div>
            <PageTitle title="Quotes"/>
            <div className="flex flex-wrap items-center justify-center gap-3">
                {items?.map(item =>(
                    <div key={item.id} className="relative rounded-md max-w-75 shadow-amber-500 text-zinc-200 bg-amber-900">
                        <div className="font-semibold">{item.quote}</div>
                        <div>{item.author}</div>   
                    </div>
                ))}
            </div>
        </div>
    )
}