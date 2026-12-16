import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';
import './site.css';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {mavrinoTheme} from './theme';
import {Home} from './Home';

createRoot(document.getElementById('root')).render(
  <Theme theme={mavrinoTheme}>
    <Home />
  </Theme>,
);
