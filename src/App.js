import './App.css';
import ProductGrid from './ProductGrid';

function App() {

  const products = [
       {
        id: 1,
        name: "iphone",
        price: 50000
       },
       {
        id: 2,
        name: "Laptop",
        price: 70000
       },
       {
        id: 3,
        name: "Watch",
        price: 5000,
       }
  ];

  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    // <div className="grid">
    //   {products.map((product) => (
    //     <div classname="card" key={product.id}>
    //       <h3>{product.name}</h3>
    //       <p>Price: ${product.price}</p>
    //     </div>
    //   ))}
    // </div>
  <div>
     <h3>Products</h3>
     <ProductGrid products={products}/>
     </div>
  );
}

export default App;
