import { useState, useRef } from 'react';
import { UploadCloud, FileText, Loader2, CheckCircle2, X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function UploadForm({ onAnalyze, isLoading }) {
  const [jd, setJd] = useState('');
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const isSubmitDisabled = isLoading || !file || !jd.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file && jd.trim()) {
      onAnalyze(file, jd);
    }
  };

  const handleFileSelect = (selectedFile) => {
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleClearFile = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer?.files?.[0];
    handleFileSelect(droppedFile);
  };

  return (
    <Card className="rounded-2xl shadow-xs border-stone-200 ring-0 border bg-white py-6 md:py-8 gap-6">
      <CardHeader className="px-6 md:px-8 gap-1">
        <CardTitle className="text-xl font-bold text-stone-900 flex items-center gap-2">
          <FileText className="text-teal-700 w-5 h-5" />
          Target Role &amp; Resume Submission
        </CardTitle>
        <CardDescription className="text-sm text-stone-500">
          Provide the official job specification along with your resume in PDF or Word format.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 md:px-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="target-jd" className="text-sm font-semibold text-stone-700 gap-1">
              Target Job Description (JD) <span className="text-rose-600">*</span>
            </Label>
            <Textarea
              id="target-jd"
              required
              rows={5}
              className="min-h-[132px] p-4 border-stone-300 rounded-xl focus-visible:ring-teal-700/15 focus-visible:border-teal-700 resize-none text-sm leading-relaxed bg-stone-50/40 text-stone-900 placeholder:text-stone-400"
              placeholder="Paste complete Job Description here (Role summary, required skills, qualifications, responsibilities)..."
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resume-upload" className="text-sm font-semibold text-stone-700 gap-1">
              Candidate Resume (PDF, DOC, DOCX) <span className="text-rose-600">*</span>
            </Label>
            <label
              htmlFor="resume-upload"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                'relative flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 transition-colors text-center cursor-pointer group select-none',
                isDragging
                  ? 'border-teal-700 bg-teal-50/40'
                  : 'border-stone-300 bg-stone-50/60 hover:border-teal-700 hover:bg-teal-50/20'
              )}
            >
              <input
                ref={fileInputRef}
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                className="sr-only"
                onChange={(e) => handleFileSelect(e.target.files?.[0])}
              />
              {file ? (
                <div className="flex flex-col items-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-2" />
                  <p className="text-stone-800 font-semibold text-sm">{file.name}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {(file.size / 1024).toFixed(1)} KB
                    </Badge>
                    <span className="text-stone-500 text-xs">Click or drag to replace</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={handleClearFile}
                      className="text-stone-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                      aria-label="Remove selected file"
                    >
                      <X className="w-3.5 h-3.5" />
                      Remove
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <UploadCloud className="w-10 h-10 text-stone-400 group-hover:text-teal-700 transition-colors mb-2" />
                  <p className="text-stone-700 font-medium text-sm">Click to browse or drop resume file</p>
                  <p className="text-stone-400 text-xs mt-1">Supports PDF, DOC, and DOCX (Up to 15MB)</p>
                </div>
              )}
            </label>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitDisabled}
            className="w-full h-12 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl shadow-xs text-sm cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-teal-100" />
                <span>Reviewing resume against the role...</span>
              </>
            ) : (
              'Generate ATS Analysis Report'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
