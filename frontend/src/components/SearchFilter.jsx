import { Search, Filter, X } from "lucide-react";

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}) {
  const handleSearchChange = (e) => {
    onSearchChange(e.target.value);
  };

  const handleStatusChange = (e) => {
    onStatusChange(e.target.value);
  };

  const handleClear = () => {
    onSearchChange("");
    onStatusChange("All");
  };

  return (
    <div className="search-filter">
      <div className="search-input-wrapper">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search company, position or location..."
          aria-label="Search jobs by company, position or location"
          className="search-input"
        />
      </div>

      <div className="filter-wrapper">
        <Filter size={16} className="filter-icon" />
        <select
          value={statusFilter}
          onChange={handleStatusChange}
          aria-label="Filter by status"
          className="status-filter"
        >
          <option value="All">All Status</option>
          <option value="Applied">Applied</option>
          <option value="Assignment">Assignment</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <button
        type="button"
        onClick={handleClear}
        className="clear-filters"
      >
        <X size={16} />
        Clear Filters
      </button>
    </div>
  );
}