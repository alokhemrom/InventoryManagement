import { Supplier } from "./supplier";
export interface Inventory {
    id: number;
    productName: string;
    description: string;
    qtyInStock: number;
    price: number;
    supplier?:Supplier;
}
