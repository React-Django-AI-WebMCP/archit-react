import { type ReactElement } from 'react';
import { render as rtlRender, type RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '@/store/store';

const AllTheProviders = ({ children }: { children: React.ReactNode }) => (
  <Provider store={store}>{children}</Provider>
);

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) =>
  rtlRender(ui, {
    wrapper: AllTheProviders,
    ...options,
  });

export {
  screen,
  waitFor,
  waitForElementToBeRemoved,
  within,
  fireEvent,
  act,
  cleanup,
  renderHook,
} from '@testing-library/react';
export type { RenderResult, RenderOptions } from '@testing-library/react';
export { customRender as render };
