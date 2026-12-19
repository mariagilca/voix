import NavbarContent from '@theme-original/Navbar/Content';
import {followPointer} from '@site/src/components/PrintFaces';

export default function IllustratedNavbar(props) {
  return (
    <div className="masthead" {...followPointer}>
      <NavbarContent {...props} />
    </div>
  );
}
