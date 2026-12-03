// The library of base components from Figma page Components. Screens import from here only.
// Mapping Figma component ↔ module ↔ variants — README.md next to this file.
import { Icon, icons, ICON_NAMES } from './atoms/icon.js';
import { ButtonPrimary } from './atoms/button-primary.js';
import { ButtonDark } from './atoms/button-dark.js';
import { ButtonSecondary } from './atoms/button-secondary.js';
import { ButtonText } from './atoms/button-text.js';
import { ButtonOnDark } from './atoms/button-on-dark.js';
import { ButtonAtmGlass } from './atoms/button-atm-glass.js';
import { ButtonIcon } from './atoms/button-icon.js';
import { ButtonGlass } from './atoms/button-glass.js';
import { Chip } from './atoms/chip.js';
import { Badge } from './atoms/badge.js';
import { StatusPill } from './atoms/status-pill.js';
import { KeypadKey } from './atoms/keypad-key.js';
import { CashTile } from './atoms/cash-tile.js';
import { AtmPin } from './atoms/atm-pin.js';
import { IconTile } from './atoms/icon-tile.js';
import { QrPlate } from './atoms/qr-plate.js';
import { Backdrop } from './atoms/backdrop.js';
import { AccountIcon } from './atoms/account-icon.js';
import { TextTitle } from './atoms/text-title.js';
import { TextAmount } from './atoms/text-amount.js';
import { TextBody } from './atoms/text-body.js';
import { TextCaption } from './atoms/text-caption.js';
import { TextAtm } from './atoms/text-atm.js';
import { TextHeading } from './atoms/text-heading.js';
import { StatusBar } from './molecules/status-bar.js';
import { NavBar } from './molecules/nav-bar.js';
import { AccountRow } from './molecules/account-row.js';
import { AtmRow } from './molecules/atm-row.js';
import { DetailRow } from './molecules/detail-row.js';
import { SearchField } from './molecules/search-field.js';
import { ChipRow } from './molecules/chip-row.js';
import { AccountPill } from './molecules/account-pill.js';
import { LimitRow } from './molecules/limit-row.js';
import { Toast } from './molecules/toast.js';
import { CodeField } from './molecules/code-field.js';
import { PlainWords } from './molecules/plain-words.js';
import { Keypad } from './organisms/keypad.js';
import { CashWidget } from './organisms/cash-widget.js';
import { QrCardAtmWindow } from './organisms/qr-card-atm-window.js';
import { Receipt } from './organisms/receipt.js';
import { Sheet } from './organisms/sheet.js';
import { AtmScreen, ATM_PORTRAIT } from './organisms/atm-screen.js';
import { haptic } from './lib/haptic.js';
import { deadEnd, hint, notice } from './lib/hint.js';
import { motionMs, motionEase, reducedMotion } from './lib/motion.js';

export {
  Icon, ICON_NAMES,
  ButtonPrimary, ButtonDark, ButtonSecondary, ButtonText, ButtonOnDark, ButtonAtmGlass, ButtonIcon, ButtonGlass,
  Chip, Badge, StatusPill, KeypadKey, CashTile, AtmPin, IconTile, QrPlate, Backdrop, AccountIcon,
  TextTitle, TextAmount, TextBody, TextCaption, TextAtm, TextHeading,
  StatusBar, NavBar, AccountRow, AtmRow, DetailRow, SearchField, ChipRow, AccountPill, LimitRow, Toast, CodeField, PlainWords,
  Keypad, CashWidget, QrCardAtmWindow, Receipt, Sheet, AtmScreen, ATM_PORTRAIT,
  haptic, deadEnd, hint, notice, motionMs, motionEase, reducedMotion,
};

// Every library component by its Figma name; the gallery and check-gallery.cjs read it.
export const registry = Object.fromEntries([
  ...Object.values(icons),
  ButtonPrimary, ButtonDark, ButtonSecondary, ButtonText, ButtonOnDark, ButtonAtmGlass, ButtonIcon, ButtonGlass,
  Chip, Badge, StatusPill, KeypadKey, CashTile, AtmPin, IconTile, QrPlate, Backdrop, AccountIcon,
  TextTitle, TextAmount, TextBody, TextCaption, TextAtm, TextHeading,
  StatusBar, NavBar, AccountRow, AtmRow, DetailRow, SearchField, ChipRow, AccountPill, LimitRow, Toast, CodeField, PlainWords,
  Keypad, CashWidget, QrCardAtmWindow, Receipt, Sheet, AtmScreen,
].map(c => [c.figmaName, c]));

// Figma components the library leaves out on purpose, with the reason.
export const skipped = {
};
