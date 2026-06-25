function ProductGrid({products}) {
    return(
      <div className="grid">
{products.map((product) => (
    <div classnAme="card" key={product.id}>
        <h3>{product.name}</h3>
        <p>Price: ${product.price}</p>
    </div>
))}
        </div>   
    )
}

export default ProductGrid;