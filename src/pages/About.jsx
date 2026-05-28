const About = () => {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-primary-red mb-6">
          About BloodFinder
        </h1>
        <p className="text-lg text-dark-text mb-8">
          BloodFinder is a platform dedicated to connecting blood donors with patients in need. Our mission is to ensure that no one suffers due to lack of blood supply.
        </p>
        <div className="space-y-4">
          <p className="text-dark-text">
            We believe in creating a community where donating blood is made easy and accessible to everyone.
          </p>
          <p className="text-dark-text">
            Join us in saving lives, one donation at a time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;