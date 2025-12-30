export type ProductCreationRequest = {
    name: string;
    skuCode: string;
    description: string;
    price: number;
    category: string;
    attributes: Record<string, string>;
}