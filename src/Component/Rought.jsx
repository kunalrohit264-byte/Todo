import { useContext } from "react";
import NavigationContext from "../contex/Navigation";
function Rought({ path, children }) {
  const { currentPath } = useContext(NavigationContext);

  if (path === currentPath) {
    return children;
  }

  return null;
}

export default Rought;
