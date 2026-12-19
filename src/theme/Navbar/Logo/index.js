import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useThemeConfig} from '@docusaurus/theme-common';
import {Speaker} from '@site/src/components/PrintFaces';

export default function NavbarLogo() {
  const {navbar: {title, logo}} = useThemeConfig();
  const star = useBaseUrl(logo.src);
  return (
    <Link className="navbar__brand" to="/">
      <span className="navbar-portrait woven-print"><Speaker /></span>
      <span className="navbar-wordmark">
        {title}
        <img src={star} width={logo.width} height={logo.height} alt="" />
      </span>
    </Link>
  );
}
