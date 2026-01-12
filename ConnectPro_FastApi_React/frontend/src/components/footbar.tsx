const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 py-12">
      <div className="container mx-auto px-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ConnectPro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
