export interface DarkModeToggleDetail {
  x: number;
  y: number;
}

export class DarkModeToggleEvent extends CustomEvent<DarkModeToggleDetail> {
  static readonly type = "darkModeToggle";

  constructor(detail: DarkModeToggleDetail) {
    super(DarkModeToggleEvent.type, { detail });
  }
}

export const isDarkModeToggleEvent = (
  event: Event
): event is DarkModeToggleEvent => event instanceof DarkModeToggleEvent;
