import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Keyboard" },
  { id: 3, name: "Mouse" },
  { id: 4, name: "Monitor" },
  { id: 5, name: "Phone" },
];

function Memo() {
  const [search, serSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  return (
    <>
      <h1>memo</h1>
    </>
  );
}

export default Memo;
