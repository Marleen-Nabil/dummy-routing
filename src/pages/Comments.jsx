import PageTitle from "../components/atoms/PageTitle";
const api='https://dummyjson.com/comments';
const response = await fetch (api);
const data = await response.json();
console.log ('data', data);
const {comments:items}=data;
console.log('items',items);
export default function Comments(){
    return(
        <div>
            <PageTitle title="Comments"/>
            <div className="flex flex-wrap items-center justify-center gap-2">
                {items?.map(item =>(
                    <div key={item.id} className="relative rounded-md shadow-gray-300 max-w-75 text-zinc-50 bg-sky-600">
                        <div className=" p-1 w-2xl border-b-amber-600 font-medium">{item.body}</div>
                        <div className="font-bold p-2">{`Likes ${item.likes}`}</div>

                    </div>
                ))}
            </div>
        </div>
    )
}