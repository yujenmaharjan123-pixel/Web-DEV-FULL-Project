import React from "react";
import { useState } from "react";
import { toast } from "react-hot-toast";

export const ListandKeysDefault = () => {
    const [list, setList] = useState([
        { id: 1, name: "product 1", price: 120, image: "vite.svg" },
        { id: 2, name: "product 2", price: 120 },
        { id: 3, name: "product 3", price: 120 }
    ]);
    return (
        <div>
            <ul className="flex flex-row">
                {list.map((item, index) => (
                    <div className="border border-amber-500 p-4">
                        <li key={index}>{item?.id}</li>
                        <li key={index}>{item?.name}</li>
                        <li key={index}><img src={item?.image} alt="" className="h-50 w-50 rounded-full bg-red-400" /> </li>
                        <li key={index}>{item?.price}</li>
                        <button onClick={() => toast.success("product added to cart.")}>add to cart</button>
                    </div>
                ))}
            </ul>
        </div>
    );
}

export default ListandKeysDefault;