import { useEffect, useState } from "react";
import { Product, productService } from "../services/productService";

interface UseProductsResult {
	products: Product[];
	loading: boolean;
	error: string | null;
	refetch: () => void;
}

export const useProducts = (): UseProductsResult => {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const fetchProducts = async () => {
		try {
			setLoading(true);
			setError(null);
			const data = await productService.fetchAllProducts();
			setProducts(data);
		} catch (err) {
			setError(err instanceof Error ? err.message : "An error occurred");
			setProducts([]);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchProducts();
	}, []);

	return {
		products,
		loading,
		error,
		refetch: fetchProducts,
	};
};

interface UseCategoryProductsResult {
	products: Product[];
	categories: string[];
	loading: boolean;
	error: string | null;
	activeCategory: string | null;
	setActiveCategory: (category: string | null) => void;
}

export const useCategoryProducts = (): UseCategoryProductsResult => {
	const [products, setProducts] = useState<Product[]>([]);
	const [categories, setCategories] = useState<string[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [activeCategory, setActiveCategory] = useState<string | null>(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				setLoading(true);
				setError(null);

				const cats = await productService.fetchCategories();
				setCategories(cats);

				const allProducts = await productService.fetchAllProducts();
				setProducts(allProducts);
			} catch (err) {
				setError(
					err instanceof Error ? err.message : "An error occurred"
				);
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, []);

	return {
		products,
		categories,
		loading,
		error,
		activeCategory,
		setActiveCategory,
	};
};
