import React, { useState } from 'react';
import { Database, Loader } from 'lucide-react';
import { Button } from '../ui/Button';
import { seedDatabase } from '../../lib/seedDatabase';

export const SeedButton: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSeed = async () => {
    setLoading(true);
    setResult(null);

    try {
      const result = await seedDatabase();
      setResult(result);
    } catch (error) {
      console.error('Seed error:', error);
      setResult({ success: false, error });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-30">
      <Button
        onClick={handleSeed}
        disabled={loading}
        variant="primary"
        className="shadow-2xl"
      >
        {loading ? (
          <>
            <Loader className="w-5 h-5 animate-spin" />
            Seeding...
          </>
        ) : (
          <>
            <Database className="w-5 h-5" />
            Seed Database
          </>
        )}
      </Button>

      {result && (
        <div
          className={`mt-2 p-4 rounded-xl ${
            result.success
              ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200'
              : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200'
          }`}
        >
          {result.success ? (
            <div>
              <p className="font-semibold mb-2">Database seeded successfully!</p>
              {result.stats && (
                <ul className="text-sm space-y-1">
                  <li>Authors: {result.stats.authors}</li>
                  <li>Posts: {result.stats.posts}</li>
                  <li>Categories: {result.stats.categories}</li>
                  <li>Tags: {result.stats.tags}</li>
                  <li>Comments: {result.stats.comments}</li>
                </ul>
              )}
            </div>
          ) : (
            <p className="font-semibold">Seeding failed. Check console for details.</p>
          )}
        </div>
      )}
    </div>
  );
};
