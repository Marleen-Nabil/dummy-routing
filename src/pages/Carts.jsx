import PageTitle from "../components/atoms/PageTitle";
const api = 'https://dummyjson.com/carts';
const response = await fetch(api);
const data = await response.json(response);
console.log('data', data);
const { carts: items } = data;
console.log('items', items);
export default function Carts() {
    return (
        <div>
            <PageTitle title="Carts List" />
            <div className="flex flex-wrap items-center justify-center gap-2 ">
                {items?.map(item => (<div key={item.id} className="relative text-white bg-amber-400 rounded-md w-full max-w-75">
                    <div>{item.title}</div>
                    <div>${item.price}</div>
                    <div>{item.quantity}</div>
                    <div>${item.total}</div>
                    <div>${item.discountedTotal}</div>
                    <div>{item.thumbnail}</div>
                </div>
                ))}
            </div>
        </div>
    )
}