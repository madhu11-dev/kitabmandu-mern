const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900 text-white px-6 md:px-20 py-12 ">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <img src="/logo1.png" alt="Kitabmandu" className="w-40 mb-4" />
            <p className="text-white">
              Your One-Stop Online Bookstore | 📚 Explore. Read. Grow.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-lg">Terms & Policies</h3>
            <ul className="space-y-2 text-white">
              <li>
                <a href="#" className="btn text-white">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="btn text-white">
                  Return Policy
                </a>
              </li>
              <li>
                <a href="#" className="btn text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="btn text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-lg">Useful Links</h3>
            <ul className="space-y-2 text-white">
              <li>
                <a href="/register" className="btn text-white">
                  Sign Up
                </a>
              </li>
              <li>
                <a href="/login" className="btn text-white">
                  Login
                </a>
              </li>
              <li>
                <a href="#" className="btn text-white">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-lg">Other Links</h3>
            <ul className="space-y-2 text-white">
              <li>
                <a href="/books" className="btn text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="/category" className="btn text-white">
                  All Categories
                </a>
              </li>
              <li>
                <a href="/wishlist" className="btn text-white">
                  Wishlist
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">Contact Us</h3>
            <p className="text-white">
              <i className="fas fa-map-marker-alt mr-2"></i> Tinkune, Kathmandu
            </p>
            <p className="text-white">
              <i className="fas fa-phone-alt mr-2"></i> 9840380297, 9824750358
            </p>
            <p className="text-white">
              <i className="fas fa-envelope mr-2"></i>{" "}
              kitabmanduonline@gmail.com
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="bg-purple-700 p-2 rounded-full hover:bg-purple-800"
              title="Scroll to Top"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-white">
          © 2025 Kitabmandu All Rights Reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
