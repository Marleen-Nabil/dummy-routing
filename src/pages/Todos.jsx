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
        </div>
    )
}