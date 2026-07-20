//? Local imports (icons,images,data to be displayed)
import { Button, ShoeCard } from "../components";
import { shoes, statistics } from "../constants";
import { bigShoe1 } from "../assets/images";

//? Hooks' and libraries' imports
import { useState } from "react";

//? Main component
const Hero = () => {
  //? State to manage main image of hero scetion
  const [bigShoeImg, setBigShoeImg] = useState(bigShoe1);

  return (
    <section
      id="home"
      className="w-full flex flex-col lg:flex-row justify-center min-h-screen gap-10 max-container"
    >
      {/* Left Content Section */}
      <div className="relative xl:w-2/5 min-h-screen flex flex-col justify-center items-start w-full max-xl:padding-x pt-28">
        <p className="text-xl font-montserrat text-coral-red dark-text-special z-20">
          Our Summer Collections
        </p>

        {/* Static Text Section - Animation removed */}
        <div className="bg-transparent lg:h-[50dvh] h-[80dvh] w-full">
          <h1 className="bg-transparent mt-0 font-palanquin text-8xl max-sm:text-[72px] font-bold">
            <span className="bg-transparent xl:whitespace-nowrap relative z-10 pr-10">
              Explore our new arrival 
            </span>
            <br className="sm:hidden" />
            <span className="bg-transparent text-coral-red inline-block mt-3 dark-text-special">
              Sneakers;
            </span>
           
           
          </h1>
        </div>

        <p className="font-montserrat text-lg dark-text-p text-lg leading-8 mt-0 max-sm:mb-14 sm:max-w-sm">
          Discover stylish Sneakers arrivals, quality comfort and innovation for
          your active life.
        </p>

        <div className="sm:ml-16 xl:ml-0 ml-8 mt-5">
          <Button label="Shop Now" iconURL={1} />
        </div>

        {/* Statistics start */}
        <div
          data-aos="fade-up"
          className="relative max-xl:padding-x flex justify-start items-start flex-wrap w-full xl:mt-20 gap-16"
        >
          {statistics.map((stat, ind) => (
            <div key={ind}>
              <p className="text-4xl font-palanquin font-bold">{stat.value}</p>
              <p className="font-montserrat dark-text-p leading-7">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        {/* Statistics end */}
      </div>

      {/* Right Side - Hero section images display */}
      <div className="relative flex flex-1 justify-center items-center xl:min-h-screen max-xl:py-40 sm:py-28 ">
        <img
          src={bigShoeImg}
          alt="Shoe Collection"
          className="object-contain relative mt-6 z-10 max_sm:w-[610px] max_sm:h-[200px] w-[400px] h-[400px]"
        />

        
      </div>
    </section>
  );
};

export default Hero;