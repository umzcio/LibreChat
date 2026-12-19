import { useContext } from 'react';
import { SystemRoles, PermissionBits, hasPermissions } from 'librechat-data-provider';
import type { MCPServerDefinition } from '~/hooks';
import { AuthContext } from '~/hooks/AuthContext';

/** Whether the viewer may change only a server's title, description and icon: an admin on a
 *  server defined in `librechat.yaml`, which has no stored record to edit. Reads the context
 *  directly so a tree without an auth provider is simply not cosmetic-only. */
export function useCosmeticOnly(server?: MCPServerDefinition | null): boolean {
  const user = useContext(AuthContext)?.user;
  if (!server || user?.role !== SystemRoles.ADMIN) {
    return false;
  }
  const fromConfig = server.source === 'yaml' || server.source === 'config';
  return fromConfig && !hasPermissions(server.effectivePermissions, PermissionBits.EDIT);
}
