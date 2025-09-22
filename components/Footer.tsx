export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-6 text-sm text-gray-600 flex flex-col sm:flex-row items-center gap-2 sm:gap-4 justify-between">
        <p>© {new Date().getFullYear()} Sean Salvador</p>
        <div className="flex gap-4">
          <a href="mailto:seanyboi702@gmail.com" className="hover:underline">Email</a>
          <a href="https://github.com/moomer1" className="hover:underline" target="_blank">GitHub</a>
          <a href="https://www.linkedin.com/in/sean-salvador" className="hover:underline" target="_blank">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
