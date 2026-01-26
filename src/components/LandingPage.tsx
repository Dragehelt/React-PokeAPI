function LandingPage() {
  return (
    <div className="landing-page">
      <video
        autoPlay
        loop
        muted
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="videos/may_waterfall.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-center text-white text-4xl font-bold mb-4 z-10">
          Welcome to the PokeAPI Project
        </h1>
      </div>
    </div>
  );
}

export default LandingPage;
