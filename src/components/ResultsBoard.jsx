import {
  CheckCircle2,
  AlertOctagon,
  FileText,
  Target,
  Sparkles,
  TrendingUp,
  Award,
  Layers
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export default function ResultsBoard({ data }) {
  const atsScore = data.atsScore ?? 0;
  const matchLevel = data.matchLevel || (atsScore >= 75 ? 'High Match' : atsScore >= 50 ? 'Moderate Match' : 'Low Match');
  const executiveSummary = data.executiveSummary || data.summary || 'Analysis complete.';
  const breakdown = data.scoreBreakdown || {
    skillsMatch: atsScore,
    experienceRelevance: Math.max(0, atsScore - 5),
    formattingAndStructure: 85
  };
  const matchedSkills = data.matchedSkills || data.matchedKeyword || [];
  const missingSkills = data.missingSkills || (data.missingKeywords ? data.missingKeywords.map(k => ({ skill: k, importance: 'Critical' })) : []);
  const criticalIssues = Array.isArray(data.criticalIssues)
    ? data.criticalIssues
    : data.issue ? [data.issue] : [];
  const recommendations = Array.isArray(data.actionableRecommendations)
    ? data.actionableRecommendations
    : data.suggestion ? [data.suggestion] : [];

  const getScoreBadge = (score) => {
    if (score >= 75) return 'text-emerald-800 bg-emerald-50 border-emerald-200';
    if (score >= 50) return 'text-amber-800 bg-amber-50 border-amber-200';
    return 'text-rose-800 bg-rose-50 border-rose-200';
  };

  return (
    <div className="mt-10 space-y-6">
      <Card className="rounded-2xl p-6 md:p-8 border-stone-200 ring-0 border shadow-xs bg-white gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold tracking-wider uppercase text-stone-400">Review Status</span>
              <Badge variant="secondary" className="text-xs font-semibold bg-stone-100 text-stone-700 border border-stone-200">
                Complete
              </Badge>
            </div>
            <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
              <Target className="text-teal-700 w-6 h-6" /> Resume Match Summary
            </h2>
            <p className="text-sm text-stone-500 mt-0.5">
              Overall fit: <span className="font-semibold text-stone-700">{matchLevel}</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className={cn('px-6 py-3 rounded-2xl border text-center', getScoreBadge(atsScore))}>
              <div className="text-3xl font-bold">{atsScore}%</div>
              <div className="text-xs font-bold uppercase tracking-wider mt-0.5">ATS Score</div>
            </div>
          </div>
        </div>

        <Separator className="bg-stone-100" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/70 space-y-2">
            <div className="flex items-center justify-between text-sm font-semibold text-stone-700">
              <span className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-teal-700" /> Skills Match</span>
              <span>{breakdown.skillsMatch}%</span>
            </div>
            <Progress value={breakdown.skillsMatch} className="bg-stone-200" indicatorClassName="bg-teal-600" />
          </div>

          <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/70 space-y-2">
            <div className="flex items-center justify-between text-sm font-semibold text-stone-700">
              <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-emerald-700" /> Experience Relevance</span>
              <span>{breakdown.experienceRelevance}%</span>
            </div>
            <Progress value={breakdown.experienceRelevance} className="bg-stone-200" indicatorClassName="bg-emerald-600" />
          </div>

          <div className="p-4 rounded-xl bg-stone-50/80 border border-stone-200/70 space-y-2">
            <div className="flex items-center justify-between text-sm font-semibold text-stone-700">
              <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-amber-600" /> Readability &amp; Format</span>
              <span>{breakdown.formattingAndStructure}%</span>
            </div>
            <Progress value={breakdown.formattingAndStructure} className="bg-stone-200" indicatorClassName="bg-amber-500" />
          </div>
        </div>
      </Card>

      <Card className="rounded-2xl p-6 md:p-8 border-stone-200 ring-0 border shadow-xs bg-white gap-3">
        <CardHeader className="p-0">
          <CardTitle className="text-base font-bold text-stone-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-stone-500" /> Recruiter Notes
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <p className="text-stone-700 leading-relaxed text-sm bg-stone-50/80 p-4 rounded-xl border border-stone-200/70">
            {executiveSummary}
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="rounded-2xl p-6 border-stone-200 ring-0 border shadow-xs bg-white gap-4">
          <CardHeader className="p-0">
            <CardTitle className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Matched Skills ({matchedSkills.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-wrap gap-2">
              {matchedSkills.length > 0 ? (
                matchedSkills.map((item, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="px-3 py-1 h-auto rounded-lg bg-emerald-50 text-emerald-800 border-emerald-200 text-xs font-semibold"
                  >
                    {typeof item === 'string' ? item : item.skill}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-stone-400 italic">No direct matching skills detected.</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl p-6 border-stone-200 ring-0 border shadow-xs bg-white gap-4">
          <CardHeader className="p-0">
            <CardTitle className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-rose-600" />
              Missing Skills ({missingSkills.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-wrap gap-2">
              {missingSkills.length > 0 ? (
                missingSkills.map((item, i) => {
                  const name = typeof item === 'string' ? item : item.skill;
                  const imp = typeof item === 'object' && item.importance ? item.importance : 'Required';
                  return (
                    <Badge
                      key={i}
                      variant="outline"
                      className="inline-flex items-center gap-1.5 px-3 py-1 h-auto rounded-lg bg-rose-50 text-rose-800 border-rose-200 text-xs font-semibold"
                    >
                      <span>{name}</span>
                      <span className="text-[10px] uppercase font-bold text-rose-600 bg-rose-100/80 px-1 py-0.2 rounded">
                        {imp}
                      </span>
                    </Badge>
                  );
                })
              ) : (
                <span className="text-xs text-emerald-700 font-medium">All essential skills accounted for.</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="rounded-2xl p-6 border-stone-200 ring-0 border shadow-xs bg-white gap-3">
          <CardHeader className="p-0">
            <CardTitle className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-amber-600" /> Gaps to Address
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="space-y-2.5">
              {criticalIssues.length > 0 ? (
                criticalIssues.map((issue, idx) => (
                  <li key={idx} className="text-xs text-stone-700 leading-relaxed bg-amber-50/70 p-3 rounded-xl border border-amber-200/70 flex items-start gap-2">
                    <span className="font-bold text-amber-700 mt-0.5">&bull;</span>
                    <span>{issue}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs text-stone-400 italic">No significant issues detected.</li>
              )}
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-2xl p-6 border-stone-200 ring-0 border shadow-xs bg-white gap-3">
          <CardHeader className="p-0">
            <CardTitle className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-700" /> Suggested Edits
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="space-y-2.5">
              {recommendations.length > 0 ? (
                recommendations.map((rec, idx) => (
                  <li key={idx} className="text-xs text-stone-700 leading-relaxed bg-teal-50/60 p-3 rounded-xl border border-teal-200/70 flex items-start gap-2">
                    <span className="font-bold text-teal-800 mt-0.5">{idx + 1}.</span>
                    <span>{rec}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs text-stone-400 italic">Resume aligns well with standard requirements.</li>
              )}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
