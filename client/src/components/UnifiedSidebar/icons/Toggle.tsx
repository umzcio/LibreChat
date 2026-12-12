import { Sidebar } from '@librechat/client';
import { useGetStartupConfig } from '~/data-provider';
import Logo from '~/components/Brand/Logo';
import SidebarIcon from './Icon';

/** The sidebar toggle's icon. On the icon-only rail, which has no room for the brand, it is the
 *  configured logo, giving way to the panel icon while the `group/toggle` button is hovered. */
export default function ToggleIcon({ open, rail }: { open: boolean; rail: boolean }) {
  const { data: config } = useGetStartupConfig();
  const logo = config?.interface?.logo;
  const icon = (
    <SidebarIcon
      icon={Sidebar}
      animation={open ? 'panel-left-close' : 'panel-left-open'}
      className="h-5 w-5 shrink-0 rtl:-scale-x-100"
    />
  );

  if (!rail || (!logo?.url && !logo?.darkUrl)) {
    return icon;
  }

  return (
    <>
      <span className="shrink-0 group-hover/toggle:hidden">
        <Logo alt="" className="h-6 w-6 rounded" />
      </span>
      <span className="hidden shrink-0 group-hover/toggle:block">{icon}</span>
    </>
  );
}
