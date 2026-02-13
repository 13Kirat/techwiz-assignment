import axios from "axios";

const API_BASE_URL = "https://fakestoreapi.com";

export interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	category: string;
	image: string;
	rating?: {
		rate: number;
		count: number;
	};
}

export interface PaginationParams {
	limit?: number;
	sort?: "asc" | "desc";
}

class ProductService {
	private cache: Map<string, Product[]> = new Map();
	private categories: string[] | null = null;

	async fetchAllProducts(params?: PaginationParams): Promise<Product[]> {
		try {
			const cacheKey = "all_products";
			if (this.cache.has(cacheKey)) {
				return this.cache.get(cacheKey) || [];
			}

			const response = await axios.get<Product[]>(
				`${API_BASE_URL}/products`,
				{
					params: params || {},
				}
			);

			this.cache.set(cacheKey, response.data);
			return response.data;
		} catch (error) {
			console.error("Error fetching products:", error);
			throw new Error("Failed to fetch products");
		}
	}

	async fetchProductById(id: number): Promise<Product> {
		try {
			const response = await axios.get<Product>(
				`${API_BASE_URL}/products/${id}`
			);
			return response.data;
		} catch (error) {
			console.error(`Error fetching product ${id}:`, error);
			throw new Error(`Failed to fetch product ${id}`);
		}
	}

	async fetchCategories(): Promise<string[]> {
		try {
			if (this.categories) {
				return this.categories;
			}

			const response = await axios.get<string[]>(
				`${API_BASE_URL}/products/categories`
			);

			this.categories = response.data;
			return response.data;
		} catch (error) {
			console.error("Error fetching categories:", error);
			throw new Error("Failed to fetch categories");
		}
	}

	async fetchProductsByCategory(category: string): Promise<Product[]> {
		try {
			const cacheKey = `category_${category}`;
			if (this.cache.has(cacheKey)) {
				return this.cache.get(cacheKey) || [];
			}

			const response = await axios.get<Product[]>(
				`${API_BASE_URL}/products/category/${category}`
			);

			this.cache.set(cacheKey, response.data);
			return response.data;
		} catch (error) {
			console.error(
				`Error fetching products for category ${category}:`,
				error
			);
			throw new Error(`Failed to fetch products for ${category}`);
		}
	}

	clearCache(): void {
		this.cache.clear();
	}
}

export const productService = new ProductService();
