import { createContext, useContext, useState } from 'react';

const SearchContext = createContext();

export const SearchProvider = (props) => {
  const [query, setQuery] = useState('');

  return (
    <SearchContext.Provider value={{ query, setQuery }}>
      {props.children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);
