import { BriefcaseBusiness } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-icon">
          <BriefcaseBusiness aria-hidden="true" />
        </span>

        <div>
          <h1 className="brand-name">JobTrack</h1>
          <p className="subtitle">
            Smart Job Application Tracker
          </p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;