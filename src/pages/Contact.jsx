const Contact = () => {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-primary-red mb-6">
          Contact Us
        </h1>
        <p className="text-lg text-dark-text mb-8">
          Have questions or want to get in touch? Reach out to us through the following channels.
        </p>
        <div className="space-y-4">
          <p className="text-dark-text">
            Email: contact@bloodfinder.org
          </p>
          <p className="text-dark-text">
            Phone: +1 (555) 123-4567
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;