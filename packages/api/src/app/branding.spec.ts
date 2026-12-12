import { applyBranding } from './branding';

describe('applyBranding', () => {
  it('maps the branding block onto interface.logo', () => {
    const config = applyBranding({
      branding: { favicon: 'a/icon.png', logoLight: 'a/light.png', logoDark: 'a/dark.png' },
    });
    expect(config.interface?.logo).toEqual({
      url: 'a/light.png',
      darkUrl: 'a/dark.png',
      iconUrl: 'a/icon.png',
    });
  });

  it('lets interface.logo win per field and keeps the rest of interface', () => {
    const config = applyBranding({
      branding: { logoLight: 'a/light.png', logoDark: 'a/dark.png' },
      interface: { logo: { url: '/yaml.svg' }, parameters: false },
    } as never);
    expect(config.interface).toEqual({
      parameters: false,
      logo: { url: '/yaml.svg', darkUrl: 'a/dark.png' },
    });
  });

  it('uses a dark-only logo in both modes', () => {
    const config = applyBranding({ branding: { logoDark: 'a/dark.png' } });
    expect(config.interface?.logo).toEqual({ url: 'a/dark.png', darkUrl: 'a/dark.png' });
  });

  it('returns the config itself without branding', () => {
    const config = {};
    expect(applyBranding(config)).toBe(config);
  });
});
