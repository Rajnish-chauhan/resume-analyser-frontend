export default function Footer() {
  return (
    <footer className="bg-stone-100/80 text-stone-500 border-t border-stone-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-center items-center">
        <p className="text-sm font-medium text-stone-500 text-center">
          &copy; {new Date().getFullYear()} <span className="font-semibold text-stone-700">ScoreMyCV</span> by{' '}
          <a
            href="https://rajnishsystems.in"
            target="_blank"
            rel="noreferrer"
            className="text-teal-700 hover:text-teal-800 hover:underline underline-offset-4 transition-colors"
          >
            rajnishsystems.in
          </a>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}
