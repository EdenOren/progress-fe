export enum SetStatus {
  Complete = 'complete',
  Technical = 'technical',
  Muscle = 'muscle',
  Skip = 'skip',
  Todo = 'todo'
}

/** Path segments of the app routes. */
export enum AppRoute {
  Home = '',
  Workouts = 'workouts',
  Workout = 'workout',
  Logs = 'logs',
  Log = 'log'
}

/** Lucide icon names. Every icon here must also be registered in app.config.ts. */
export enum Icon {
  Dumbbell = 'dumbbell',
  NotebookPen = 'notebook-pen',
  History = 'history',
  Timer = 'timer',
  Play = 'play',
  Pause = 'pause',
  Check = 'check',
  Plus = 'plus',
  Pencil = 'pencil',
  ListChecks = 'list-checks',
  Flag = 'flag',
  X = 'x',
  ChevronRight = 'chevron-right',
  ArrowLeft = 'arrow-left',
  CircleCheck = 'circle-check',
  ArrowUp = 'arrow-up',
  BicepsFlexed = 'biceps-flexed',
  ChevronsRight = 'chevrons-right',
  Scale = 'scale',
  GlassWater = 'glass-water',
  Ruler = 'ruler'
}

/** Icon sizes in px, the same as the --app-icon-* tokens. */
export enum IconSize {
  Small = 20,
  Medium = 24,
  Large = 32
}

/** Theme container colour of a tile. */
export enum TileColor {
  Primary = 'primary',
  Secondary = 'secondary'
}

/** Button styles from the design: one filled button per screen, the rest tonal or text. */
export enum ButtonAppearance {
  Filled = 'filled',
  Tonal = 'tonal',
  Text = 'text'
}

/** Button heights, the same as the --app-touch-* tokens. */
export enum ButtonSize {
  Default = 'default',
  Large = 'large'
}

export enum ButtonType {
  Button = 'button',
  Submit = 'submit'
}
