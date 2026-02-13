import { Link } from "react-router-dom";

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="text-sm text-gray-500 mb-6">
      <Link to="/" className="hover:text-green-600">
        Home
      </Link>

      {items.map((item, i) => (
        <span key={i}>
          {" "}›{" "}
          {item.to ? (
            <Link
              to={item.to}
              className="hover:text-green-600 capitalize"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-700 capitalize">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumb;
