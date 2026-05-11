import "./accordian.css";
import Link from "./Link";
function Sidebar() {
  return (
    <div className="sidebar__content">
      <Link className="link__style" to="/days">
        To day
      </Link>
      <Link className="link__style" to="/week">
        Week
      </Link>
      <Link className="link__style" to="/month">
        Month
      </Link>
    </div>
  );
}

export default Sidebar;
