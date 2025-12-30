import type { ProductCreationRequest } from "@/types/ProductCreationalRequest";
import type { ProductDto } from "../types/ProductDto";



export async function fetchProducts(pageSize: number, pageNumber: number): Promise<ProductDto[]> {
    const baseUrl = "http://localhost:9082";
    const url = `${baseUrl}/api/v1/products?pageSize=${pageSize}&page=${pageNumber}`
    console.log("Fetching products from URL: ", url);
    const response = await fetch(url);

    if (!response?.ok) {
        console.log("Response not ok:", response);
        throw new Error("Failed to fetch products");
    }
    return response.json();
}


export async function createProduct(productData: ProductCreationRequest): Promise<void> {
    const baseUrl = "http://localhost:9082";
    const url = `${baseUrl}/api/v1/products`;
    console.log("Creating product with data: ", productData);
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(productData)
    });

    if(!response.status.toString().startsWith('2')){
        console.log("Failed to create product, status:", response);
        throw new Error("Failed to create product");
    } 
    return response.json();
}