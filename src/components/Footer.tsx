import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Canadian University Admissions</h3>
            <p className="text-gray-400 text-sm">
              Thorough, secure, and informative resource for university admissions across Canada.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/universities" className="hover:text-white">All Universities</Link></li>
              <li><Link href="/resources" className="hover:text-white">Admission Guides</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="https://universitystudy.ca" target="_blank" rel="noopener noreferrer" className="hover:text-white">UniversityStudy.ca</a></li>
              <li><a href="https://www.ouac.on.ca" target="_blank" rel="noopener noreferrer" className="hover:text-white">OUAC (Ontario)</a></li>
              <li><a href="https://www.educationplannerbc.ca" target="_blank" rel="noopener noreferrer" className="hover:text-white">EducationPlannerBC</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/about" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Canadian University Admissions. Information is for guidance only. Always verify with official university sources.</p>
        </div>
      </div>
    </footer>
  );
}
