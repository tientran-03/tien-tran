import { compose } from 'ramda';

import {
  withClasses,
  withEventEmitter,
  withToaster,
} from '../react_utils';

import { App as A } from './app';
import classes from './app.module.scss';
import { withMuiTheme } from '../mui_theme';

export const App = compose(
  withClasses(classes),
  withEventEmitter,
  withToaster,
  withMuiTheme,
)(A);
