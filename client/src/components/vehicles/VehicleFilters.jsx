import "./VehicleFilters.css";

function VehicleFilters({ filters, onChange, onSubmit, onReset }) {
  // Update one filter without deleting the other filter values.
  function handleChange(event) {
    const { name, value } = event.target;

    onChange({
      ...filters,
      [name]: value,
    });
  }

  return (
    <form className="vehicle-filters" onSubmit={onSubmit}>
      <div className="filter-group">
        <label htmlFor="search">Search vehicles</label>

        <input
          id="search"
          name="search"
          type="text"
          placeholder="Search make or model"
          value={filters.search}
          onChange={handleChange}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="make">Make</label>

        <input
          id="make"
          name="make"
          type="text"
          placeholder="Example: Toyota"
          value={filters.make}
          onChange={handleChange}
        />

        <small>Enter the exact vehicle make.</small>
      </div>

      <div className="filter-group">
        <label htmlFor="minPrice">Minimum price ($)</label>

        <input
          id="minPrice"
          name="minPrice"
          type="number"
          min="0"
          step="0.01"
          placeholder="0"
          value={filters.minPrice}
          onChange={handleChange}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="maxPrice">Maximum price ($)</label>

        <input
          id="maxPrice"
          name="maxPrice"
          type="number"
          min="0"
          step="0.01"
          placeholder="No maximum"
          value={filters.maxPrice}
          onChange={handleChange}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="sort">Sort by price</label>

        <select
          id="sort"
          name="sort"
          value={filters.sort}
          onChange={handleChange}
        >
          <option value="">Newest first</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      <div className="filter-actions">
        <button type="submit" className="filter-submit">
          Apply Filters
        </button>

        <button type="button" className="filter-reset" onClick={onReset}>
          Clear Filters
        </button>
      </div>
    </form>
  );
}

export default VehicleFilters;
