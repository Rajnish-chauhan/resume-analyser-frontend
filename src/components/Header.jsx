import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-white/95 backdrop-blur border-b border-stone-200 text-stone-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          <Link to="/" className="flex items-center gap-3 group select-none cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center shadow-xs group-hover:bg-teal-800 transition-colors">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 3.5C6 2.67157 6.67157 2 7.5 2H13.5L18 6.5V20.5C18 21.3284 17.3284 22 16.5 22H7.5C6.67157 22 6 21.3284 6 20.5V3.5Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.5 2V6.5H18"
                  stroke="#CCFBF1"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 13.5L11.5 16L16 10.5"
                  stroke="#99F6E4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight text-stone-900 flex items-center">
                  ScoreMy<span className="text-teal-700">CV</span>
                </span>
                <Badge
                  variant="secondary"
                  className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-stone-100 text-stone-600 border border-stone-200"
                >
                  ATS Pro
                </Badge>
              </div>
              <p className="text-[11px] font-medium text-stone-500 -mt-0.5">
                Resume &amp; Job Match Review
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/80 hover:text-emerald-900 text-xs font-semibold shadow-none cursor-pointer"
            >
              <Link to="/admin" title="Verified System">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
