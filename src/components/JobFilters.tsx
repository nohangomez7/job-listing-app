interface JobFiltersProps {
    departments: string[];
    locations: string[];
    jobTypes: string[];
    selectedDepartment: string;
    selectedLocation: string;
    selectedType: string;
    searchQuery: string;
    onDepartmentChange: (dept: string) => void;
    onLocationChange: (loc: string) => void;
    onTypeChange: (type: string) => void;
    onSearchChange: (query: string) => void;
}

export default function JobFilters({
    departments,
    locations,
    jobTypes,
    selectedDepartment,
    selectedLocation,
    selectedType,
    searchQuery,
    onDepartmentChange,
    onLocationChange,
    onTypeChange,
    onSearchChange,
}: JobFiltersProps) {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter Jobs</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Search Input */}
                <div>
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                        Search by title
                    </label>
                    <input
                        type="text"
                        id="search"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="e.g. Designer"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                {/* Department Filter */}
                <div>
                    <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                        Department
                    </label>
                    <select
                        id="department"
                        value={selectedDepartment}
                        onChange={(e) => onDepartmentChange(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">All Departments</option>
                        {departments.map((dept) => (
                            <option key={dept} value={dept}>
                                {dept}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Location Filter */}
                <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                    </label>
                    <select
                        id="location"
                        value={selectedLocation}
                        onChange={(e) => onLocationChange(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">All Locations</option>
                        {locations.map((loc) => (
                            <option key={loc} value={loc}>
                                {loc}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Job Type Filter */}
                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                        Job Type
                    </label>
                    <select
                        id="type"
                        value={selectedType}
                        onChange={(e) => onTypeChange(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">All Types</option>
                        {jobTypes.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}