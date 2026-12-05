import { render } from '@testing-library/react';
import PortfolioHero from './components/Portfolio';

test('renders portfolio without crashing', () => {
  render(<PortfolioHero />);
});
