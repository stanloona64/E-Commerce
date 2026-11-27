import axios from "axios";

const catalogApi = axios.create({
  baseURL:
    import.meta.env.VITE_CATALOG_API_URL ||
    "https://workintech-fe-ecommerce.onrender.com",
});

export default catalogApi;
