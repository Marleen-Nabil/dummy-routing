import PageTitle from "../components/atoms/PageTitle";
const api='https://dummyjson.com/quotes';
const response= await fetch(api);
const data=await response.json();
console.log('data', data);
const {quptes:items}=data;
console.log('items', items);
export default function Quotes(){
    return(
        <div>
            <PageTitle title="Quotes"/>
        </div>
    )
}