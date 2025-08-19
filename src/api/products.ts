import axios from "axios";

export async function getProducts(query?: string) {
  if (query) {
    return await axios
      .get(`${process.env.API_URL}/products?${query}`)
      .then((res) => res.data);
  }
  return axios.get(`${process.env.API_URL}/products`).then((res) => res.data);
}

export async function getProductBySlug(slug: string) {
  //   return await axios
  //     .get(`${process.env.API_URL}/products/${slug}`)
  //     .then((res) => res.data);
  console.log("hi");
}

export async function getProductsByCategory(category: string, query?: string) {
  if (query) {
    return await axios
      .get(`${process.env.API_URL}/products/category/${category}?${query}`)
      .then((res) => res.data);
  }
  return axios
    .get(`${process.env.API_URL}/products/category/${category}`)
    .then((res) => res.data);
}

export async function getReviewsOfProduct(productId: string) {
  return await axios
    .get(`${process.env.API_URL}/products/${productId}/reviews`)
    .then((res) => res.data);
}
