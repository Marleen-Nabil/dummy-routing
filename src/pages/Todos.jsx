import PageTitle from "../components/atoms/PageTitle";
const api ='https://dummyjson.com/todos';
const response= await fetch(api);
const data= await response.json();
console.log('data', data);
const {todos:items}=data;
console.log('items', items);
export default function Todos(){
    return(
        <div>
            <PageTitle title="Todos"/>
            <div className="flex flex-wrap items-center justify-center gap-2">
                {items?.map(item =>(
                    <div key={item.id} className="relative rounded-md max-w-75 text-zinc-200 bg-fuchsia-600 ">
                        <div>{item.todo}</div>
                        <div>{item.completed}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}