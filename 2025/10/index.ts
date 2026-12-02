import type { FixedLengthTuple } from 'lib';
import { input } from './input';

class Machine<L extends number> {
  public indicatorLights: FixedLengthTuple<L, boolean>;
  public indicatorLightDiagram: FixedLengthTuple<L, boolean>;
  public buttonWirings: number[];
  constructor(
    indicatorLightDiagram: FixedLengthTuple<L, boolean>,
    buttonWirings: number[],
  ) {
    this.indicatorLights = indicatorLightDiagram.map(() => false) as FixedLengthTuple<L, boolean>;
    this.indicatorLightDiagram = indicatorLightDiagram;
    this.buttonWirings = buttonWirings;
  }
  public pressButton(button: number) {
    (this.buttonWirings[button] ?? [])
      .map
  }
}

