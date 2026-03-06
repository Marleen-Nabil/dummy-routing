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
        </div>
    )
}