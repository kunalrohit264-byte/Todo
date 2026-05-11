import { useContext } from "react";
import NavigationContext from "../contex/Navigation";
function Link({ to, children }) {
  const { navigate } = useContext(NavigationContext);
  const handleClick = (event) => {
    if (event.ctrlkey || event.metakey) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a className="link__style" href={to} onClick={handleClick}>
      {children}
    </a>
  );
}

export default Link;
