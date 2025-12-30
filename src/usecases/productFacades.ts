import { toProduct } from "../adapter/toProduct";
import { fetchProducts ,createProduct} from "../api/productApi";
import type { Product } from "../types/Product";
import type { ProductCreationRequest } from "../types/ProductCreationalRequest";

export async function loadAllProducts() : Promise<Product[]> {
    console.log("Loading all products...");
    const dtos = await fetchProducts(20,0);
    console.log("Fetched Product DTOs: ", dtos);
    return dtos.data.productDetailsResponses.map(toProduct)
} 

export async function addNewProduct(productCreationalRequest: ProductCreationRequest ): Promise<String> {

    const dto = await createProduct(productCreationalRequest);
    console.log("Create Product Response DTO:facade ", dto);

    
    if(dto?.data != null){
        return "Product created successfully";
    }
    return "Failed to create product";

}