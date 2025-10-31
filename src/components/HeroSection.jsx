import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <>
      <div className="container max-w-7xl pt-20 mx-auto px-6 ">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
          Virtual Build tools
          <span className="bg-gradient-to-r from-orange-500 to-red-800 bg-clip-text text-transparent">
            {" "}
            for <br></br> developers
          </span>
        </h1>
        <p className="text-center mt-10 text-neutral-500 text-lg max-w-5xl mx-auto">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset sheets containing Lorem Ipsum passages, and
          more recently with desktop publishing software like Aldus PageMaker
          including versions of Lorem Ipsum.
        </p>
        <div className="flex justify-center mt-10">
          <a
            href="#"
            className="bg-gradient-to-r from-orange-400 to-orange-800 px-3 py-2 rounded-md transition-all duration-0 hover:from-transparent hover:to-transparent hover:border text-white"
          >
            Start free
          </a>
          <a
            href="#"
            className="border text-white px-6 py-2 ml-6 rounded-lg transition-colors duration-1000 ease-in-out hover:bg-gradient-to-r from-orange-400 to-orange-800"
          >
            Documentation
          </a>
        </div>
        <div className="flex mt-10 justify-center">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="rounded-lg w-1/2 border border-orange-500 shadow-orange-400 mx-4 my-4"
          >
            <source src={video1} type="video/mp4" />
            your browser does not support the video tag.
          </video>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="rounded-lg w-1/2 border border-orange-500 shadow-orange-400 mx-4 my-4"
          >
            <source src={video2} type="video/mp4" />
            your browser does not support the video tag.
          </video>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
