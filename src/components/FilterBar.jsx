export default function FilterBar({ filters, onFilterChange }) {
  return (
    <div className="card flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Search Videos
        </label>
        <input
          type="text"
          value={filters.searchQuery || ''}
          onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
          placeholder="Search by title or description..."
          className="input-field"
        />
      </div>

      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Filter by Status
        </label>
        <select
          value={filters.status || ''}
          onChange={(e) => onFilterChange({ status: e.target.value || null })}
          className="input-field"
        >
          <option value="">All Videos</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>
    </div>
  );
}
