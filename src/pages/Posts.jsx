import PageTitle from "../components/atoms/PageTitle";
const api = 'https://dummyjson.com/posts';
const response = await fetch(api);
const data = await response.json();
console.log('data', data);
const{posts:items}=data;
console.log('items',items);
export default function Posts(){
    return(
        <div>
            <PageTitle title="Posts"/>
            <div className="flex flex-wrap items-center justify-center gap-2">
                {items?.map(item => (<div key={item.id} className="relative rounded-xl shadow-purple-300 max-w-75 text-zinc-200 bg-purple-800">
                    <div>{item.title}</div>
                </div>

                ))}
            </div>
        </div>
    )
}