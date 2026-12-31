import hero from "../../assets/images/hero.jpg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="relative min-h-dvh bg-cover bg-center px-6 pt-50 text-white md:pt-100"
      style={{ backgroundImage: `url("${hero}")` }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-black/40" />

      <div className="relative  text-center">
        <h1 className="text-5xl font-bold md:text-7xl dark:text-blue-300">
          Discover the best properties in DUBAI
        </h1>

        <Link
          to="./properties"
          className="mt-4   inline-block text-4xl font-bold dark:text-orange-400"
        >
          See Properties
        </Link>
      </div>
    </section>
  );
}

export default Hero;
