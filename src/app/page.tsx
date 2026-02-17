'use client';

import { useEffect, useState } from 'react';
import { Job } from '@/types/job';
import JobCard from '@/components/JobCard';
import JobFilters from '@/components/JobFilters';

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch jobs from the API
  useEffect(() => {
    async function fetchJobs() {
      try {
        const response = await fetch('https://gist.githubusercontent.com/nohangomez7/ae9e2eed9f84dec9de352675d98c400e/raw/849fe1cd30ceabae5773beb5b23e16f33639ef4a/jobs.json');
        const data = await response.json();
        setJobs(data);
        setFilteredJobs(data);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  // Apply filters whenever any filter changes
  useEffect(() => {
    let result = jobs;

    // Filter by department
    if (selectedDepartment) {
      result = result.filter((job) => job.department === selectedDepartment);
    }

    // Filter by location
    if (selectedLocation) {
      result = result.filter((job) => job.location === selectedLocation);
    }

    // Filter by type
    if (selectedType) {
      result = result.filter((job) => job.type === selectedType);
    }

    // Filter by search query (title)
    if (searchQuery) {
      result = result.filter((job) =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredJobs(result);
  }, [selectedDepartment, selectedLocation, selectedType, searchQuery, jobs]);

  // Get unique values for filter options
  const departments = Array.from(new Set(jobs.map((job) => job.department)));
  const locations = Array.from(new Set(jobs.map((job) => job.location)));
  const jobTypes = Array.from(new Set(jobs.map((job) => job.type)));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading jobs...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Join Our Team
          </h1>
          <p className="text-lg text-gray-600">
            Explore open positions and find your next opportunity
          </p>
        </div>

        <JobFilters
          departments={departments}
          locations={locations}
          jobTypes={jobTypes}
          selectedDepartment={selectedDepartment}
          selectedLocation={selectedLocation}
          selectedType={selectedType}
          searchQuery={searchQuery}
          onDepartmentChange={setSelectedDepartment}
          onLocationChange={setSelectedLocation}
          onTypeChange={setSelectedType}
          onSearchChange={setSearchQuery}
        />

        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredJobs.length} of {jobs.length} jobs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No jobs found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}


