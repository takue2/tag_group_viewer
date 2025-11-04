'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Repository, Tag } from '@/types/config';

interface RepositoryData {
  repository: Repository;
  groupedTags: Record<string, Tag[]>;
}

export default function RepositoryDetailPage() {
  const params = useParams();
  const [data, setData] = useState<RepositoryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/tags/${params.id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch repository data');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    if (params.id) {
      fetchData();
    }
  }, [params.id]);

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
        <div className="text-red-600 text-lg mb-4">Error: {error}</div>
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          ← Back to repositories
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 text-lg mb-4">Repository not found</div>
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          ← Back to repositories
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <Link href="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
          ← Back to repositories
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {data.repository.name}
            </h2>
            <a
              href={data.repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800"
            >
              {data.repository.url}
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {Object.entries(data.groupedTags).map(([groupName, tags]) => (
          <div key={groupName} className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              {groupName}
              <span className="ml-2 text-sm font-normal text-gray-600">
                ({tags.length} tags)
              </span>
            </h3>
            
            {tags.length === 0 ? (
              <p className="text-gray-500 italic">No tags found for this group</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tags.map((tag) => (
                  <div
                    key={tag.name}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 truncate">
                        {tag.name}
                      </h4>
                      <a
                        href={tag.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        View →
                      </a>
                    </div>
                    <p className="text-sm text-gray-600">
                      {new Date(tag.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}