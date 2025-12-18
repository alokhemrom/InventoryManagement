import { Category } from './category';

export interface Inventory {
    id: number;
    productName: string;
    description: string;
    qtyInStock: number;
    price: number;
    category?: Category;
}
