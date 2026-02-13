import { Product } from "../services/productService";

export const searchProducts = (
	products: Product[],
	searchQuery: string
): Product[] => {
	if (!searchQuery.trim()) {
		return products;
	}

	const query = searchQuery.toLowerCase();
	return products.filter(
		(product) =>
			product.title.toLowerCase().includes(query) ||
			product.description.toLowerCase().includes(query)
	);
};

export const filterByCategory = (
	products: Product[],
	category: string | null
): Product[] => {
	if (!category) {
		return products;
	}
	return products.filter((product) => product.category === category);
};

export const sortProducts = (
	products: Product[],
	sortBy: "price-low" | "price-high" | "title" | "rating"
): Product[] => {
	const sorted = [...products];

	switch (sortBy) {
		case "price-low":
			return sorted.sort((a, b) => a.price - b.price);
		case "price-high":
			return sorted.sort((a, b) => b.price - a.price);
		case "title":
			return sorted.sort((a, b) => a.title.localeCompare(b.title));
		case "rating":
			return sorted.sort(
				(a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)
			);
		default:
			return sorted;
	}
};
