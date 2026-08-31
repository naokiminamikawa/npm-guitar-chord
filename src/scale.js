import { NOTES, FLAT_TO_SHARP } from "./notes.js";

const INTERVALS = {
  major: [2, 2, 1, 2, 2, 2],
  minor: [2, 1, 2, 2, 1, 2],
};

export class Scale {
  constructor(root, type) {
    this.root = FLAT_TO_SHARP[root] || root;
    this.type = type.toLowerCase();
  }

  notes() {
    const rootIndex = NOTES.indexOf(this.root);

    if (rootIndex === -1) {
      return null;
    }

    const intervals = INTERVALS[this.type];

    if (!intervals) {
      return null;
    }

    const result = [this.root];
    let currentIndex = rootIndex;

    return result.concat(
      intervals.map((interval) => {
        currentIndex = (currentIndex + interval) % NOTES.length;
        return NOTES[currentIndex];
      }),
    );
  }
}
