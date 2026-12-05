import { useAtom } from 'jotai';
import { Button, TooltipAnchor } from '@librechat/client';
import OpenSidebar, { CLOSE_SIDEBAR_ID } from '~/components/Chat/Menus/OpenSidebar';
import { sidebarLabelsAtom, resolveSidebarLabels } from '~/store/sidebarLabels';
import useDirection, { inlineSide } from '~/hooks/Nav/useDirection';
import ToggleIcon from '~/components/UnifiedSidebar/icons/Toggle';
import useDrawerViewport from '~/hooks/Nav/useDrawerViewport';
import { useGetStartupConfig } from '~/data-provider';
import { useLocalize } from '~/hooks';
import { cn } from '~/utils';

export default function WorkspaceToggle() {
  const localize = useLocalize();
  const mobile = useDrawerViewport();
  const tooltipSide = inlineSide(useDirection(), 'end');
  const { data: config } = useGetStartupConfig();
  const [preference, setPreference] = useAtom(sidebarLabelsAtom);
  if (mobile) {
    return <OpenSidebar testId="workspace-navigation-toggle" />;
  }
  if (typeof config?.interface?.sidebarLabels === 'boolean') {
    return null;
  }
  const labels = resolveSidebarLabels(preference);
  const label = localize(labels ? 'com_nav_close_sidebar' : 'com_nav_open_sidebar');
  return (
    <TooltipAnchor
      side={tooltipSide}
      description={label}
      render={
        <Button
          id={labels ? CLOSE_SIDEBAR_ID : undefined}
          data-testid={labels ? 'close-sidebar-button' : 'open-sidebar-button'}
          variant="nav"
          size={labels ? 'nav-row' : 'icon'}
          aria-label={label}
          aria-expanded={labels}
          className={cn('group/toggle', labels ? 'w-full shrink-0' : 'h-9 w-9 shrink-0')}
          onClick={() => setPreference(labels ? 'icons' : 'labels')}
        >
          <ToggleIcon open={labels} />
          <span data-sidebar-navigation-label="" aria-hidden={!labels}>
            {label}
          </span>
        </Button>
      }
    />
  );
}
