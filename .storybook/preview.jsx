import { useEffect } from 'react';
// The production stylesheet stack — no Storybook-only styles.
import '../src/styles/tokens.css';
import '../src/styles/base.css';
import '../src/styles/components.css';
import '../src/styles/layout.css';
import '../src/styles/pages.css';
import { ToastProvider } from '../src/context/ToastContext.jsx';
import { CartProvider } from '../src/context/CartContext.jsx';

/**
 * Real direction (not just text alignment). In the canvas it sets <html dir/lang>, exactly like production;
 * on docs pages only the story previews get the direction (the wrapper below), so the docs chrome and
 * props tables stay readable. Logical properties (inline-start/end) resolve against the nearest dir.
 */
function DirectionDecorator(Story, context) {
  const dir = context.globals.direction ?? 'rtl';
  const isCanvas = context.viewMode === 'story';
  useEffect(() => {
    document.documentElement.dir = isCanvas ? dir : 'ltr';
    document.documentElement.lang = isCanvas && dir === 'rtl' ? 'he' : 'en';
  }, [dir, isCanvas]);
  return (
    <div dir={dir}>
      <Story />
    </div>
  );
}

/** Same providers as main.jsx, so cart/toast behavior is the production behavior. */
function AppProviders(Story) {
  return (
    <ToastProvider>
      <CartProvider>
        <Story />
      </CartProvider>
    </ToastProvider>
  );
}

const viewports = {
  mobile: { name: 'Mobile 390', styles: { width: '390px', height: '844px' }, type: 'mobile' },
  mobileSmall: { name: 'Mobile 360', styles: { width: '360px', height: '780px' }, type: 'mobile' },
  tablet: { name: 'Tablet 820', styles: { width: '820px', height: '1180px' }, type: 'tablet' },
  desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
};

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  tags: ['autodocs'],
  decorators: [AppProviders, DirectionDecorator],
  globalTypes: {
    direction: {
      description: 'כיוון המסמך',
      toolbar: {
        title: 'Direction',
        icon: 'transfer',
        items: [
          { value: 'rtl', title: 'RTL · עברית' },
          { value: 'ltr', title: 'LTR' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    direction: 'rtl',
    backgrounds: { value: 'cream' },
  },
  parameters: {
    layout: 'padded',
    controls: { expanded: true, sort: 'requiredFirst' },
    viewport: { options: viewports },
    backgrounds: {
      options: {
        cream: { name: 'Page · cream', value: '#fbf5ef' },
        surface: { name: 'Surface · white', value: '#ffffff' },
        inverse: { name: 'Inverse · deep teal', value: '#073b3e' },
      },
    },
    // Page-level landmark/heading rules don't apply to components shown in isolation
    // (Pages/* stories keep the full rule set). Contrast stays on — see DESIGN-SYSTEM.md.
    a11y: {
      test: 'todo',
      config: {
        rules: [
          { id: 'landmark-one-main', enabled: false },
          { id: 'page-has-heading-one', enabled: false },
          { id: 'region', enabled: false },
        ],
      },
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Foundations',
          ['Colors', 'Typography', 'Spacing', 'Radius & Borders', 'Shadows', 'Icons', 'Breakpoints & Motion'],
          'Layout',
          'Navigation',
          'Buttons & Actions',
          'Cards',
          'Forms & Inputs',
          'Feedback & Overlays',
          'Specialized',
          'Pages',
        ],
      },
    },
  },
};

export default preview;
