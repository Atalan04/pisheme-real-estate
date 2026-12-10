import about from "../assets/images/about.jpg";

function AboutPage() {
  return (
    <div className={"dark:bg-gray-950 dark:text-white w-full min-h-screen"}>
      <div className={" max-w-5xl  mx-auto px-4 sm:px-6"}>
        <div className="text-left pt-10">
          <h1 className={"font-bold text-xl pb-3 pt-10"}>About PishEstate</h1>
          <p>
            At PishEstate, we make buying and selling real estate simpler,
            clearer, and more rewarding. Whether you’re looking for your next
            home or ready to sell a property, our team is here to guide you
            through every step with trusted advice and personalized support.
          </p>
          <h2 className={"font-bold text-lkg pb-3 pt-4"}>Our Approach</h2>
          <p>
            We combine local market knowledge, transparent communication, and a
            commitment to your goals to help you make confident real estate
            decisions.
          </p>
          <h2 className={"font-bold text-lkg pb-3 pt-4"}>Our Mission</h2>
          <p>
            Our mission is to make every property journey more straightforward
            and successful—from the first conversation to the final handshake.
          </p>
        </div>
        <div className="mt-4 mr-6  pb-4 flex justify-end">
          <img
            src={about}
            alt="About"
            className={"object-cover size-110  rounded-lg mt-4 "}
          />
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
