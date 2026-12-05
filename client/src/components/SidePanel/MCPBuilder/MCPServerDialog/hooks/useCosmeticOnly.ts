import { SystemRoles, PermissionBits, hasPermissions } from 'librechat-data-provider';
import type { MCPServerDefinition } from '~/hooks';
import { useAuthContext } from '~/hooks';

/** Whether the viewer may change only a server's title, description and icon: an admin on a
 *  server defined in `librechat.yaml`, which has no stored record to edit. */
export function useCosmeticOnly(server?: MCPServerDefinition | null): boolean {
  const { user } = useAuthContext();
  if (!server || user?.role !== SystemRoles.ADMIN) {
    return false;
  }
  const fromConfig = server.source === 'yaml' || server.source === 'config';
  return fromConfig && !hasPermissions(server.effectivePermissions, PermissionBits.EDIT);
}
