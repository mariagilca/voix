import Copyright from '@theme-original/Footer/Copyright';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import {ArrowUp} from '@phosphor-icons/react/dist/ssr/ArrowUp';
import Mural from './Mural';

export default function FooterSignature(props) {
  return (
    <>
      <div className="footer-signature">
        <Copyright {...props} />
        <NavbarColorModeToggle />
        <a href="#top">
          Back to top <ArrowUp size={19} weight="bold" aria-hidden />
        </a>
      </div>
      <Mural />
    </>
  );
}
