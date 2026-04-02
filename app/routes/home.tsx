import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { client } from "../lib/urql";

const GET_PRODUCTS = `
  query GetProducts {
    products(options: { take: 5 }) {
      items {
        id
        name
      }
    }
  }
`;

export async function loader() {
  const result = await client.query(GET_PRODUCTS, {}).toPromise();
  return {
    products: result.data?.products?.items ?? [],
    error: result.error?.message,
  };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "My Shop Storefront" },
    { name: "description", content: "Welcome to My Shop Storefront!" },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { products, error } = loaderData;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="p-8 text-center">
        <h1 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 drop-shadow-md">
          My Shop Storefront
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          React Router 7 + Tailwind CSS v4 + Vendure Shop API
        </p>

        <div className="mt-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            Featured Products
          </h2>
          
          {error && (
            <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
              <span className="font-medium">Error:</span> {error}
            </div>
          )}

          {products.length > 0 ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {products.map((product: any) => (
                <li key={product.id} className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                  <span className="text-lg font-semibold text-slate-700 dark:text-slate-300">
                    {product.name}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 italic">No products found. Make sure Issue 2 (Populate) has been completed!</p>
          )}
        </div>
      </div>
      <Welcome />
    </div>
  );
}
