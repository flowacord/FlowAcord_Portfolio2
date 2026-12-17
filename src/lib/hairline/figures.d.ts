type Figure = {
  /** Stops the figure and removes everything it drew. */
  destroy(): void;
};

/** The connector on its cable. send() carries one entry through it in `ms` milliseconds. */
export function relay(el: HTMLElement, label: string): Figure & { send(ms: number): void };
