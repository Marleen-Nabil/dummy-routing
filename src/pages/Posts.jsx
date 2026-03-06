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
        </div>
    )
}