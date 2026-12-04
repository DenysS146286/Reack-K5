function Item({ product, onEdit, onDelete }) {
    return (
      <tr>
        <td>{product.name}</td>
        <td>{product.category}</td>
        <td>{product.price} zł</td>
  
        <td>
          <button onClick={() => onEdit(product)}>
            Edit
          </button>
  
          <button onClick={() => onDelete(product)}>
            Delete
          </button>
        </td>
      </tr>
    );
  }
  
  export default Item;