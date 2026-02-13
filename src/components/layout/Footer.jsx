const Footer = () => {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <h3 className="text-white text-lg font-semibold mb-3">
            About Us
          </h3>
          <p className="text-sm">
            We provide organic, natural and farm-fresh food products
            sourced directly from trusted farmers.
          </p>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-3">
            Contact
          </h3>
          <p className="text-sm">📞 +91 98765 43210</p>
          <p className="text-sm">✉️ support@yourstore.com</p>
          <p className="text-sm">📍 Tamil Nadu, India</p>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-3">
            Store Hours
          </h3>
          <p className="text-sm">Mon – Sat: 9 AM – 9 PM</p>
          <p className="text-sm">Sunday: Closed</p>
        </div>

      </div>

      <div className="text-center text-sm py-4 border-t border-white/10">
        © {new Date().getFullYear()} Your Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
