'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Repository } from '@/types/config';

export default function HomePage() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRepositories() {
      try {
        const response = await fetch('/api/repositories');
        if (!response.ok) {
          throw new Error('Failed to fetch repositories');
        }
        const data = await response.json();
        setRepositories(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchRepositories();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 text-lg">Error: {error}</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Repositories</h2>
        <p className="text-gray-600">
          Click on a repository to view its release tags grouped by categories.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repositories.map((repository) => (
          <Link
            key={repository.id}
            href={`/repository/${repository.id}`}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-200"
          >
            <div className="flex flex-col h-full">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {repository.name}
              </h3>
              
              <p className="text-sm text-gray-600 mb-4 flex-grow">
                {repository.url}
              </p>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Tag Groups:</p>
                <div className="flex flex-wrap gap-2">
                  {repository.tagGroups.map((group, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {group.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}