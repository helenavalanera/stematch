import { Account } from '../account/Account.tsx';
import { LocalAccount } from '../account/LocalAccount.tsx';
import { isAccountEnabled } from '../lib/config.ts';
import { renderPage } from '../lib/renderPage.tsx';

renderPage(isAccountEnabled ? <Account /> : <LocalAccount />);
