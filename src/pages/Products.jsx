import PageTitle from "../components/atoms/PageTitle";
const api='https://dummyjson.com/products';
const response= await fetch(api);
const data = await response.json();
console.log('data',data);
const {products:items}= data;
console.log('items', items);
export default function Products (){
    return(
        <div>
            <PageTitle title="Products List"/>
        </div>
    )
}