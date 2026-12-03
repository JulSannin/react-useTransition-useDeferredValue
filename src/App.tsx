import { useState, ChangeEvent, useMemo, useDeferredValue } from 'react';
import { generateProducts, filterProducts } from './utils.ts';
import { ProductList } from './ProductList';
import './App.css';

export const App = () => {
  const [value, setValue] = useState('');
  const [filterTerm, setFilterTerm] = useState('');

  const deferredFilterTerm = useDeferredValue(filterTerm);

  const dummyProducts = useMemo(() => generateProducts(), []);
  const filteredProducts = useMemo(() => filterProducts(deferredFilterTerm, dummyProducts), [deferredFilterTerm, dummyProducts]);

  const updateFilterHandler = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setFilterTerm(event.target.value);
  };

  return (
    <>
      <input value={value} className="input" type="text" onChange={updateFilterHandler} />
      <ProductList products={filteredProducts} />
    </>
  );
};
