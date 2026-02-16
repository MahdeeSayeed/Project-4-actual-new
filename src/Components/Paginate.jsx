import { Card } from "antd";
import items from "antd/es/list/Item";
// import React, { useEffect, useEffect, useState } from 'react';
import ReactPaginate from "react-paginate";
import { useSelector } from "react-redux";
import { ProductReducer } from "../Slice/ProductSlice";
import { useEffect, useState } from "react";

const Paginate = ({ itemsPerPage }) => {
  const [item, setItem] = useState([]);

  const Products = useSelector((state) => ProductReducer.Products);

  const safeProducts = Products || [];
  console.log(Products);

  const items = Products;

  function Items({ currentItems }) {
    return (
      <>
        {currentItems &&
          currentItems.map((item, idx) => {
            return (
              <Card
                key={idx}
                ProductData={item}
                id={item.idx}
                src={item.thumbnail}
                title={item.title}
                price={item.price}
                discountprice={Math.round(
                  item.price - (item.discountPercentage * item.price) / 100
                )}
                review={item.reviews.lenght}
                percentage="40"
                rating={item.rating}
              />
            );
          })}
      </>
    );
  }
  const [itemOffset, setItemOffset] = useState(0);

  const endOffset = itemOffset + itemsPerPage;

  const currentItems = safeProducts.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(safeProducts.length / itemsPerPage);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % items.length;
    setItemOffset(newOffset);
  };

  useEffect(() => {
    const data = Array.from({ lenght: 4 }, (_, i) => ({
      id: i + 1,
      name: `Products ${i + 1}`,
    }));
    setItem(data);
  }, []);

  return (
    <>
      <Items currentItems={currentItems} />
      <ReactPaginate
        breakLabel="..."
        nextLabel=""
        onPageChange={handlePageClick}
        pageRangeDisplayed={pageCount}
        pageCount={4}
        previousLabel=""
        renderOnZeroPageCount={null}
        pageClassName="px-7 py-3.1  bg-black text-white"
        className="flex gap-2.5 cursor-pointer mr-121"
      />
    </>
  );
};

export default Paginate;
