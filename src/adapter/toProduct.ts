import type { Product } from "../types/Product";
import type { ProductDto } from "../types/ProductDto";


/*
    Converts a ProductDto to a Product.
    adapter design pattern.
*/
export const toProduct = (productDto: ProductDto): Product => {
    return {
        id: productDto.id,
        name: productDto.name,
        price: productDto.price,
        description: productDto.description,
        category: productDto.category
    };
};