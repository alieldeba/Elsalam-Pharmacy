import axios from "axios";

export async function getCategories(params?: string) {
  if (params) {
    return await axios
      .get(`${process.env.API_URL}/categories?${params}`)
      .then((res) => res.data.data);
  }
  return axios
    .get(`${process.env.API_URL}/categories`)
    .then((res) => res.data.data);
}

export async function getCategoryBySlug(slug: string) {
  return await axios
    .get(`${process.env.API_URL}/categories/${slug}`)
    .then((res) => res.data);
}
