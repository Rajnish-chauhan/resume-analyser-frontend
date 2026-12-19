import { useState, useEffect } from 'react';
import { FileText, Eye, AlertCircle, Briefcase, BarChart3, Lock, LogOut } from 'lucide-react';
import Layout from '../components/Layout';
import ResultsBoard from '../components/ResultsBoard';
import { adminApi } from '../api/adminApi';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(adminApi.getToken()));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [resumes, setResumes] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [activeTab, setActiveTab] = useState('document');
  const [loading, setLoading] = useState(() => Boolean(adminApi.getToken()));

  // Hits backend /api/auth/login directly - NO password in frontend!
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setSubmitting(true);

    try {
      const result = await adminApi.login(username, password);
      if (result.success) {
        setLoading(true);
        setIsAuthenticated(true);
      } else {
        setLoginError(result.message || 'Invalid credentials.');
      }
    } catch (err) {
      console.error('Login request failed:', err);
      if (err.response && err.response.status === 401) {
        setLoginError('Invalid Username or Password (Backend Rejected).');
      } else if (err.response && err.response.status === 404) {
        setLoginError('Auth endpoint not found on backend.');
      } else {
        setLoginError('Backend connection failed. Make sure backend is running.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await adminApi.logout();
    setIsAuthenticated(false);
    setResumes([]);
    setSelectedDoc(null);
    setUsername('');
    setPassword('');
  };

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    let cancelled = false;
    const fetchResumes = async () => {
      try {
        const data = await adminApi.getAllResumes();
        if (!cancelled) {
          setResumes([...data].reverse());
        }
      } catch (error) {
        if (error.response && error.response.status === 401) {
          await adminApi.logout();
          if (!cancelled) {
            setIsAuthenticated(false);
            setResumes([]);
            setSelectedDoc(null);
          }
        } else {
          console.error('Error fetching resume records:', error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchResumes();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const parseAiReport = (jsonString) => {
    try {
      if (typeof jsonString === 'object') return jsonString;
      let clean = jsonString.trim();
      if (clean.startsWith('```json')) clean = clean.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      return JSON.parse(clean);
    } catch {
      return null;
    }
  };

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-[55vh]">
          <Card className="p-8 rounded-2xl shadow-xs border-stone-200 ring-0 border max-w-md w-full text-center bg-white gap-6">
            <CardHeader className="p-0 items-center text-center gap-1">
              <div className="bg-stone-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 border border-stone-200/70">
                <Lock className="w-6 h-6 text-teal-700" />
              </div>
              <CardTitle className="text-xl font-bold text-stone-900">Administrative Sign-In</CardTitle>
              <CardDescription className="text-xs text-stone-500">
                Secured by ScoreMyCV backend authorization.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-0">
              {loginError && (
                <Alert variant="destructive" className="mb-4 p-3 bg-rose-50 text-rose-700 border-rose-200 rounded-lg text-left">
                  <AlertCircle className="h-4 w-4 text-rose-600" />
                  <AlertDescription className="text-xs font-semibold text-rose-700">
                    {loginError}
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleLogin} className="flex flex-col gap-4 text-left">
                <div className="space-y-1.5">
                  <Label htmlFor="admin-username" className="text-xs font-semibold text-stone-700">
                    Username
                  </Label>
                  <Input
                    id="admin-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="h-11 px-3 border-stone-300 rounded-xl focus-visible:ring-teal-700/15 focus-visible:border-teal-700 text-sm bg-stone-50/40"
                    placeholder="Enter admin username"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="admin-password" className="text-xs font-semibold text-stone-700">
                    Password
                  </Label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 px-3 border-stone-300 rounded-xl focus-visible:ring-teal-700/15 focus-visible:border-teal-700 text-sm bg-stone-50/40"
                    placeholder="Enter admin password"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full h-11 bg-teal-700 text-white font-semibold rounded-xl hover:bg-teal-800 text-sm cursor-pointer disabled:cursor-not-allowed"
                >
                  {submitting ? 'Verifying with Backend...' : 'Authenticate'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
            <Briefcase className="text-teal-700 w-6 h-6" /> Resume Audit Database
          </h2>
          <p className="text-xs text-stone-500 mt-1">Review candidate documents, JDs, and parsed evaluation reports.</p>
        </div>

        <Button
          variant="outline"
          onClick={handleLogout}
          className="text-xs font-semibold px-3.5 py-2 h-9 rounded-xl border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 hover:text-rose-800 cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Log Out
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 h-[720px]">
        <Card className="w-full lg:w-1/3 rounded-2xl shadow-xs border-stone-200 ring-0 border flex flex-col overflow-hidden bg-white py-0 gap-0">
          <div className="bg-stone-50 p-4 border-b border-stone-200 flex items-center justify-between">
            <h3 className="font-bold text-stone-700 text-xs uppercase tracking-wider">Candidate Profiles</h3>
            <Badge variant="secondary" className="bg-stone-200 text-stone-700 font-bold px-2 py-0.5 text-xs">
              {resumes.length}
            </Badge>
          </div>

          <div className="p-3 overflow-y-auto grow space-y-2">
            {loading && <p className="text-stone-400 text-center text-xs mt-6">Loading submissions...</p>}

            {!loading && resumes.length === 0 && (
              <div className="text-center mt-12 text-stone-400 flex flex-col items-center">
                <AlertCircle className="w-8 h-8 mb-2 opacity-40" />
                <p className="text-xs">No records found.</p>
              </div>
            )}

            {resumes.map((doc) => (
              <button
                type="button"
                key={doc.id}
                onClick={() => {
                  setSelectedDoc(doc);
                  setActiveTab('document');
                }}
                className={cn(
                  'w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer',
                  selectedDoc?.id === doc.id
                    ? 'bg-teal-50/50 border-teal-700 shadow-xs ring-1 ring-teal-700/30'
                    : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/60'
                )}
              >
                <p className="font-semibold text-xs text-stone-800 truncate" title={doc.fileName}>
                  {doc.fileName || 'Untitled File'}
                </p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[10px] font-mono text-stone-400 truncate">
                    ID: {doc.id.substring(doc.id.length - 6)}
                  </span>
                  <Badge variant="secondary" className="flex items-center gap-1 text-[10px] font-bold text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                    <Eye className="w-3 h-3" /> Select
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="w-full lg:w-2/3 rounded-2xl shadow-xs border-stone-200 ring-0 border overflow-hidden flex flex-col bg-white py-0 gap-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full gap-0">
            <TabsList className="w-full h-auto rounded-none border-b border-stone-200 bg-stone-50 p-0 grid grid-cols-3">
              <TabsTrigger
                value="document"
                disabled={!selectedDoc}
                className="rounded-none py-3 text-xs font-semibold data-[state=active]:text-teal-800 data-[state=active]:border-b-2 data-[state=active]:border-teal-700 data-[state=active]:bg-white data-[state=active]:shadow-none text-stone-500 hover:text-stone-700 cursor-pointer disabled:cursor-not-allowed"
              >
                <FileText className="w-3.5 h-3.5" /> Resume Document
              </TabsTrigger>
              <TabsTrigger
                value="jd"
                disabled={!selectedDoc}
                className="rounded-none py-3 text-xs font-semibold data-[state=active]:text-teal-800 data-[state=active]:border-b-2 data-[state=active]:border-teal-700 data-[state=active]:bg-white data-[state=active]:shadow-none text-stone-500 hover:text-stone-700 cursor-pointer disabled:cursor-not-allowed"
              >
                <Briefcase className="w-3.5 h-3.5" /> Target JD
              </TabsTrigger>
              <TabsTrigger
                value="report"
                disabled={!selectedDoc}
                className="rounded-none py-3 text-xs font-semibold data-[state=active]:text-teal-800 data-[state=active]:border-b-2 data-[state=active]:border-teal-700 data-[state=active]:bg-white data-[state=active]:shadow-none text-stone-500 hover:text-stone-700 cursor-pointer disabled:cursor-not-allowed"
              >
                <BarChart3 className="w-3.5 h-3.5" /> Full Audit Report
              </TabsTrigger>
            </TabsList>

            <div className="grow bg-stone-100/70 relative overflow-hidden">
              {!selectedDoc ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-400 bg-stone-50/70">
                  <FileText className="w-12 h-12 mb-3 opacity-30" />
                  <p className="text-sm font-medium text-stone-600">No Candidate Selected</p>
                  <p className="text-xs mt-1 text-stone-400">Select an entry from the left column to view its details.</p>
                </div>
              ) : (
                <>
                  <TabsContent value="document" className="h-full w-full m-0">
                    {selectedDoc.fileName?.toLowerCase().includes('.doc') ? (
                      <div className="flex flex-col items-center justify-center h-full bg-white p-8 text-center">
                        <FileText className="w-16 h-16 text-stone-400 mb-3" />
                        <h4 className="text-base font-bold text-stone-800">Word Processing Document</h4>
                        <p className="text-xs text-stone-500 mb-5 max-w-sm">DOC/DOCX files cannot be embedded directly in standard browser iframes.</p>
                        <Button asChild className="bg-teal-700 hover:bg-teal-800 text-white font-semibold py-2.5 px-5 h-auto rounded-xl text-xs cursor-pointer">
                          <a href={adminApi.getPdfUrl(selectedDoc.gridFsFileId)} download>
                            Download Raw File
                          </a>
                        </Button>
                      </div>
                    ) : (
                      <iframe
                        src={adminApi.getPdfUrl(selectedDoc.gridFsFileId)}
                        className="w-full h-full border-none bg-white"
                        title="Resume Viewer"
                      />
                    )}
                  </TabsContent>

                  <TabsContent value="jd" className="h-full w-full bg-white p-6 overflow-y-auto m-0">
                    <h4 className="text-sm font-bold text-stone-800 mb-3">Job Description Text</h4>
                    <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 whitespace-pre-wrap text-stone-700 text-xs leading-relaxed">
                      {selectedDoc.jobDescription || 'No Job Description text was supplied.'}
                    </div>
                  </TabsContent>

                  <TabsContent value="report" className="h-full w-full bg-[#FAF8F5] p-6 overflow-y-auto m-0">
                    {(() => {
                      const report = parseAiReport(selectedDoc.aiReport);
                      if (!report) {
                        return <p className="text-xs text-rose-600">Failed to deserialize JSON report.</p>;
                      }
                      return <ResultsBoard data={report} />;
                    })()}
                  </TabsContent>
                </>
              )}
            </div>
          </Tabs>
        </Card>
      </div>
    </Layout>
  );
}
