import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/orebiSlice";
import { productLink } from "./productPath";

const ProductCard = ({ item }) => {
  const dispatch = useDispatch();
  const link = productLink(item);

  const handleAdd = () =>
    dispatch(
      addToCart({
        _id: item._id,
        name: item.productName,
        quantity: 1,
        image: item.img,
        badge: item.badge,
        price: item.price,
        colors: item.color,
      })
    );

  return (
    <article className="flex flex-col">
      <Link
        {...link}
        className="relative block bg-tint p-2 transition-colors duration-200 hover:bg-cobalt focus-visible:bg-cobalt"
      >
        <img
          className="aspect-square w-full object-cover"
          src={item.img}
          alt={item.productName}
          loading="lazy"
          width="370"
          height="370"
        />
        {item.badge && (
          <span className="absolute left-2 top-2 bg-tomato px-2 py-1 text-xs font-bold uppercase text-white">
            New
          </span>
        )}
        {item.material && (
          <span className="absolute bottom-2 right-2 bg-ink px-2 py-1 text-xs font-bold uppercase text-paper">
            {item.material}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <h3 className="font-display font-bold leading-tight">
          <Link {...link}>{item.productName}</Link>
        </h3>
        <p className="text-sm">
          ${item.price} · {item.color}
        </p>
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${item.productName} to bag`}
          className="mt-auto min-h-[44px] border-2 border-ink font-bold transition-colors duration-200 hover:bg-ink hover:text-paper"
        >
          Add to bag
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
