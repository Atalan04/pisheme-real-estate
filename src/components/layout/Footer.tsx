import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full bg-rose-900 text-white shadow-lg flex justify-center py-8">
      {/* کانتینر مرکزی با دقیقاً همان پهنا و رفتارهای هدر */}
      <div className="w-[90%] sm:w-[85%] lg:max-xl:w-[80%] xl:w-full max-w-7xl mx-auto px-2 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8">
        
        {/* بخش شبکه‌های اجتماعی */}
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="mb-3 text-lg font-bold text-white tracking-wide">
            Social Media
          </h2>
          <img src="" alt="" />
        </div>

        {/* بخش لینک‌ها */}
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="mb-3 text-lg font-bold text-white tracking-wide">
            Links
          </h2>
          <ul className="flex flex-col items-center sm:items-start space-y-2.5">
            <li>
              <Link
                to="/about-us"
                className="inline-block text-sm font-medium text-orange-500 hover:text-orange-400 transition-colors duration-200"
              >
                About us
              </Link>
            </li>
            <li>
              <Link
                to="/properties"
                className="inline-block text-sm font-medium text-orange-500 hover:text-orange-400 transition-colors duration-200"
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="inline-block text-sm font-medium text-orange-500 hover:text-orange-400 transition-colors duration-200"
              >
                Contact us
              </Link>
            </li>
          </ul>
        </div>

        {/* بخش کپی‌رایت / دولوپر */}
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="text-lg font-bold text-white tracking-wide">
            Developed By Atalan©
          </h2>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
