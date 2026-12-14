// Storybook documents the REAL app components (src/**), styled by the REAL global CSS.
// Version 10.6 — the newest line that supports the project's Vite 5 (11.x needs Vite 6+).

// The app's vite.config reads VITE_BASE; a relative base lets asset() resolve
// /images/* from Storybook's static dir both in dev and in the static build.
process.env.VITE_BASE = './';

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  staticDirs: ['../public'],
  docs: { defaultName: 'תיעוד' },
  core: { disableTelemetry: true },
};

export default config;
