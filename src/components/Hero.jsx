import hero from "../assets/hero.svg";

function Hero() {
  return (
    <section className="max-h-screen mt-2 mx-4 flex items-center justify-center">
      <img
        src={hero}
        alt="Hero"
        className="w-full max-h-screen"
      />
    </section>
  );
}

export default Hero;