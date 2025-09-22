import React, { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import { useDispatch } from "react-redux";
import {
  FilterByStock,
  FilterByType,
  FilterByBrand,
  FilterByFrameSize,
  SortByHighPrice,
  SortByLowPrice,
  SortByRating,
  FilterByPrice,
} from "../store/productsSlice";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";
import { filters } from "../store/constans";

export function HomePage() {
  const initialState = { id: 0, name: "", min: 0, max: 0 }
  const [isChecked, setIsChecked] = useState(false);
  const [types, setTypes] = useState("");
  const [brands, setBrands] = useState("");
  const [frameSizes, setFrameSizes] = useState("");
  const [selectedRange, setSelectedRange] = useState(initialState)

  const dispatch = useDispatch();
  const handleChangeCheckbox = () => {
    dispatch(FilterByStock(isChecked));
    setIsChecked((prev) => !prev);
  };
  const handleChangeTypes = (event: SelectChangeEvent) => {
    setTypes(event.target.value);
  };

  const handleChangeBrands = (event: SelectChangeEvent) => {
    setBrands(event.target.value);
  };

  const handleChangeFrameSizes = (event: SelectChangeEvent) => {
    setFrameSizes(event.target.value);
  };

  const handleChangePriceRange = (event: SelectChangeEvent) => {
    const selectedValue = event.target.value;
    const selectedRange = filters.priceRanges.find((item) =>{
      return item.name === selectedValue
    })
    setSelectedRange(selectedRange || initialState)
  }

  useEffect(() => {
    dispatch(FilterByType(types));
  }, [types]);

  useEffect(() => {
    dispatch(FilterByBrand(brands));
  }, [brands])


  useEffect(() => {
    if(frameSizes) {
      dispatch(FilterByFrameSize(frameSizes))
    }
  }, [frameSizes])

  useEffect(() => {
    if (selectedRange.name) {
      dispatch(FilterByPrice(selectedRange));
    }
  }, [selectedRange]);

  return (
    <>
      <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
        <InputLabel id="demo-simple-select-label">Types</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={types || ""}
          label="types"
          onChange={handleChangeTypes}
        >
          {filters.types.map((type) => (
            <MenuItem value={type} key={type}>
              {type}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
        <InputLabel id="demo-simple-select-label">Brands</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={brands || ""}
          label="brands"
          onChange={handleChangeBrands}
        >
          {filters.brands.map((brand) => (
            <MenuItem value={brand} key={brand}>
              {brand}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
        <InputLabel id="demo-simple-select-label">FrameSizes</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={frameSizes || ""}
          label="frameSizes"
          onChange={handleChangeFrameSizes}
        >
          {filters.frameSizes.map((frameSize) => (
            <MenuItem value={frameSize} key={frameSize}>
              {frameSize}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
        <InputLabel id="demo-simple-select-label">Price</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectedRange.name}
          label="price"
          onChange={handleChangePriceRange}
        >
          {filters.priceRanges.map((priceRange) => (
            <MenuItem value={priceRange.name} key={priceRange.id}>
              {priceRange.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <label htmlFor="В наличии">
        <input
          name="isChecked"
          checked={isChecked}
          type="checkbox"
          id="inStock"
          onChange={handleChangeCheckbox}
        />
        <div>
        <button onClick={() => dispatch(SortByHighPrice())}>Сортировать по возрастанию цены</button>
        <button onClick={() => dispatch(SortByLowPrice())}>Сортировать по убыванию цены</button>
        <button onClick={() => dispatch(SortByRating())}>Сортировать по рейтингу</button>


        </div>
        <span>В наличии</span>
      </label>
      <ProductList />
    </>
  );
}
