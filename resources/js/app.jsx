import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/tiptap/styles.css';
import 'nprogress/nprogress.css';
import '../css/theme-tokens.css';
import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { DirectionProvider, MantineProvider, createTheme, v8CssVariablesResolver } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { configureRegionalDateTime } from './utils/datetime';
import { DARK_MODE_ENABLED } from './utils/theme';

const theme = createTheme({
  defaultRadius: 'sm',
  primaryColor: 'blue',
  primaryShade: { light: 6, dark: 6 },
  colors: {
    blue: [
      '#eef2fb',
      '#d8e1f5',
      '#b8c7ec',
      '#8da4e0',
      '#5f7fd4',
      '#3d5ec2',
      '#24419B',
      '#1e3785',
      '#182d70',
      '#122257',
    ],
    yellow: [
      '#fff9db',
      '#fff2b3',
      '#ffe880',
      '#ffdd4d',
      '#ffd226',
      '#FFC810',
      '#e6b200',
      '#cc9c00',
      '#a67e00',
      '#806000',
    ],
    dark: [
      '#C1C2C5',
      '#A6A7AB',
      '#909296',
      '#5c5f66',
      '#373A40',
      '#2C2E33',
      '#25262b',
      '#1A1B1E',
      '#141517',
      '#101113',
    ],
  },
  components: {
    Select: {
      defaultProps: {
        rightSection: <IconChevronDown size={15} stroke={1.7} className='wl-select-chevron' />,
        comboboxProps: {
          transitionProps: { transition: 'pop-top-left', duration: 160 },
        },
      },
    },
    MultiSelect: {
      defaultProps: {
        rightSection: <IconChevronDown size={15} stroke={1.7} className='wl-select-chevron' />,
        comboboxProps: {
          transitionProps: { transition: 'pop-top-left', duration: 160 },
        },
      },
    },
  },
});

const appName = window.document.getElementsByTagName('title')[0]?.innerText || 'Rakonex';
const pages = import.meta.glob('./pages/**/*.jsx');
const pageCache = new Map();

createInertiaApp({
  title: title => `${title} - ${appName}`,
  resolve: name => {
    if (!pageCache.has(name)) {
      pageCache.set(name, resolvePageComponent(`./pages/${name}.jsx`, pages));
    }

    return pageCache.get(name);
  },
  setup({ el, App, props }) {
    const regional = props.initialPage?.props?.shared?.regional;
    if (regional) {
      configureRegionalDateTime({
        timezone: regional.timezone,
        dateFormat: regional.date_format,
        timeFormat: regional.time_format,
        locale: regional.locale,
        components: {
    Select: {
      defaultProps: {
        rightSection: <IconChevronDown size={15} stroke={1.7} className='wl-select-chevron' />,
        comboboxProps: {
          transitionProps: { transition: 'pop-top-left', duration: 160 },
        },
      },
    },
    MultiSelect: {
      defaultProps: {
        rightSection: <IconChevronDown size={15} stroke={1.7} className='wl-select-chevron' />,
        comboboxProps: {
          transitionProps: { transition: 'pop-top-left', duration: 160 },
        },
      },
    },
  },
});
    }

    const initialDirection = regional?.rtl ? 'rtl' : 'ltr';
    const root = createRoot(el);

    root.render(
      <DirectionProvider initialDirection={initialDirection}>
        <MantineProvider
          theme={theme}
          cssVariablesResolver={v8CssVariablesResolver}
          defaultColorScheme='auto'
          forceColorScheme={DARK_MODE_ENABLED ? undefined : 'light'}
        >
          <Notifications />
          <ModalsProvider>
            <App {...props} />
          </ModalsProvider>
        </MantineProvider>
      </DirectionProvider>
    );
  },
  progress: false,
  components: {
    Select: {
      defaultProps: {
        rightSection: <IconChevronDown size={15} stroke={1.7} className='wl-select-chevron' />,
        comboboxProps: {
          transitionProps: { transition: 'pop-top-left', duration: 160 },
        },
      },
    },
    MultiSelect: {
      defaultProps: {
        rightSection: <IconChevronDown size={15} stroke={1.7} className='wl-select-chevron' />,
        comboboxProps: {
          transitionProps: { transition: 'pop-top-left', duration: 160 },
        },
      },
    },
  },
});
