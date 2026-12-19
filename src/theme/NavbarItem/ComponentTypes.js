import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import DefaultNavbarItem from '@theme/NavbarItem/DefaultNavbarItem';
import {Listener} from '@site/src/components/PrintFaces';
import {ArrowUpRight} from '@phosphor-icons/react/dist/ssr/ArrowUpRight';

function ContactLink({label, mobile, ...props}) {
  return (
    <DefaultNavbarItem
      {...props}
      mobile={mobile}
      label={<>
        <span className="navbar-contact">
          {label}<ArrowUpRight size={21} weight="bold" aria-hidden />
        </span>
        {!mobile && <span className="navbar-portrait woven-print"><Listener /></span>}
      </>}
    />
  );
}

export default {...ComponentTypes, 'custom-contact': ContactLink};
