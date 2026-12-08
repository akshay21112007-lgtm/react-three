import { useMemo, useState } from "react";
function Product(){
    const [price,setprice]=useState(500);
    const [quantity,setquantity]=useState(2);
    const total=useMemo(() =>{
        return price*quantity;
    },[price,quantity]);
    return(
        <div>
            <h2>total:{total}</h2>
            <h2>price:{quantity}</h2>
            <h2>price:{price}</h2>

            <button className="bg-green-300 p1 rounded-md"onClick={() =>setprice((prev)=>prev+100)}>
                increase price
            </button>

             <button className="bg-green-300 p1 rounded-md"onClick={() =>setquantity((prev)=>prev+1)}>
                increase quantity
            </button>

        </div>
    )
};
export default Product;