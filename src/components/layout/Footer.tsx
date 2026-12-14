import { Link } from "react-router-dom";
import linkedin from "../../assets/icons/linkedin.png";

function Footer() {
  return (
    <footer className="w-full bg-rose-900 text-white shadow-lg flex justify-center py-8">
      <div className="w-[90%] sm:w-[85%] lg:max-xl:w-[80%] xl:w-full max-w-7xl mx-auto px-2 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8">
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="mb-3 text-lg font-bold text-white tracking-wide">
            Social Media
          </h2>
          <a
            href="https://www.linkedin.com/in/ahmadrezah/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ahmadreza's LinkeIn Profile"
          >
            <img src={linkedin} alt="linkedIn" />
          </a>
        </div>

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
