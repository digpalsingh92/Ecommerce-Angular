export interface Product {
    id?: string;
    _id?: string;
    title: string;
    description: string;
    price: number;
    category: string;
    stock: number;
    images: string[];
}