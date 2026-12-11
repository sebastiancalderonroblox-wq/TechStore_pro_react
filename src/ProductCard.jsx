function ProductCard(props) {
  return (
    <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white">
      <img
        src={props.imagen}
        alt={props.nombre}
        className="w-full h-48 object-cover rounded-lg"
      />
      <h3 className="font-bold text-lg">{props.nombre}</h3>
      <p className="text-texto-dim text-sm">{props.descripcion}</p>
      <p className="text-verde font-extrabold">{props.precio}</p>
    </div>
  );
}

export default ProductCard;
