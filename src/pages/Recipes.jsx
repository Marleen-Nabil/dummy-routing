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
    </div>
};