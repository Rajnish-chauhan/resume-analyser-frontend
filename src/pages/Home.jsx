import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import Layout from '../components/Layout';
import UploadForm from '../components/UploadForm';
import ResultsBoard from '../components/ResultsBoard';
import { resumeApi } from '../api/adminApi';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async (file, jd) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await resumeApi.analyzeAts(file, jd);
      setResults(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to analyze resume. Please verify the backend service is operational.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="text-center max-w-2xl mx-auto mb-9">
        <Badge
          variant="outline"
          className="inline-flex items-center gap-2 px-3 py-1 h-auto rounded-full bg-teal-50 border-teal-200/80 text-teal-800 text-xs font-semibold mb-4"
        >
          ScoreMyCV ATS Check v2.0
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
          Score Your Resume Against Top ATS Filters
        </h1>
        <p className="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
          Compare your resume with a job description, spot missing skills, and get practical suggestions before you apply.
        </p>
      </div>

      <UploadForm onAnalyze={handleAnalyze} isLoading={loading} />

      {error && (
        <Alert variant="destructive" className="mt-6 bg-rose-50 text-rose-800 border-rose-200 rounded-xl p-4">
          <AlertCircle className="h-4 w-4 text-rose-600" />
          <AlertTitle className="text-sm font-semibold">Analysis Error</AlertTitle>
          <AlertDescription className="text-sm text-rose-700">{error}</AlertDescription>
        </Alert>
      )}

      {results && <ResultsBoard data={results} />}
    </Layout>
  );
}
