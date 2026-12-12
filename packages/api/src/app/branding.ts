import type { TCustomConfig, TLogoConfig } from 'librechat-data-provider';

/**
 * Maps this fork's top-level `branding` block onto `interface.logo`, so the logo and icon reach
 * every place the app draws them. A field set under `interface.logo` wins. Returns `config`
 * itself when there is no branding.
 */
export function applyBranding(config: Partial<TCustomConfig>): Partial<TCustomConfig> {
  const { favicon, logoLight, logoDark } = config.branding ?? {};
  const url = logoLight ?? logoDark;
  if (!url && !favicon) {
    return config;
  }
  const logo: TLogoConfig = {
    ...(url && { url }),
    ...(logoDark && { darkUrl: logoDark }),
    ...(favicon && { iconUrl: favicon }),
    ...config.interface?.logo,
  };
  return { ...config, interface: { ...config.interface, logo } as TCustomConfig['interface'] };
}
