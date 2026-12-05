import { Sidebar } from '@librechat/client';
import { useGetStartupConfig } from '~/data-provider';
import SidebarIcon from './Icon';

/** The sidebar toggle's icon: the branding logo when one is configured, giving way to the
 *  panel icon while the `group/toggle` button around it is hovered. */
export default function ToggleIcon({ open }: { open: boolean }) {
  const { data: startupConfig } = useGetStartupConfig();
  const { logoLight, logoDark } = startupConfig?.branding ?? {};
  const animation = open ? 'panel-left-close' : 'panel-left-open';

  if (!logoLight && !logoDark) {
    return (
      <SidebarIcon
        icon={Sidebar}
        animation={animation}
        className="h-5 w-5 shrink-0 rtl:-scale-x-100"
      />
    );
  }

  return (
    <>
      <img
        src={logoLight ?? logoDark}
        className="h-6 w-6 shrink-0 rounded object-contain group-hover/toggle:hidden dark:hidden"
        alt=""
        aria-hidden="true"
      />
      <img
        src={logoDark ?? logoLight}
        className="hidden h-6 w-6 shrink-0 rounded object-contain group-hover/toggle:!hidden dark:block"
        alt=""
        aria-hidden="true"
      />
      <span className="hidden shrink-0 group-hover/toggle:!block">
        <SidebarIcon
          icon={Sidebar}
          animation={animation}
          className="h-5 w-5 shrink-0 rtl:-scale-x-100"
        />
      </span>
    </>
  );
}
