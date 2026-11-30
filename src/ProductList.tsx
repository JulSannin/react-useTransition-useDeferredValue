import {memo} from "react";
import { Product } from "./types";

type Props = {
  products: Product[]
}

export const ProductList = memo(({ products }: Props)  => {
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
)