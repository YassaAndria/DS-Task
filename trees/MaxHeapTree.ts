class LargestOnTopHeap {
    public numbers: number[];

    constructor() {
        this.numbers = [];
    }

    addNumber(num: number) {
        this.numbers.push(num);
        this.moveUp();
    }

    moveUp() {
        let curr = this.numbers.length - 1;

        while (curr > 0) {
            let pIndex = Math.floor((curr - 1) / 2);

            if (this.numbers[curr] > this.numbers[pIndex]) {
                let t = this.numbers[pIndex];
                this.numbers[pIndex] = this.numbers[curr];
                this.numbers[curr] = t;

                curr = pIndex;
            } else {
                break;
            }
        }
    }

    extractMax() {
        if (this.numbers.length === 0) return null;
        if (this.numbers.length === 1) return this.numbers.pop();

        let maxVal = this.numbers[0];
        let endVal = this.numbers.pop();

        if (endVal !== undefined) {
            this.numbers[0] = endVal;
            this.moveDown();
        }

        return maxVal;
    }

    moveDown() {
        let pos = 0;

        while (true) {
            let l = 2 * pos + 1;
            let r = 2 * pos + 2;
            let biggest = pos;

            if (l < this.numbers.length && this.numbers[l] > this.numbers[biggest]) {
                biggest = l;
            }
            if (r < this.numbers.length && this.numbers[r] > this.numbers[biggest]) {
                biggest = r;
            }

            if (biggest != pos) {
                let temp = this.numbers[pos];
                this.numbers[pos] = this.numbers[biggest];
                this.numbers[biggest] = temp;

                pos = biggest;
            } else {
                break;
            }
        }
    }
}

export default LargestOnTopHeap;

let maxH = new LargestOnTopHeap();
maxH.addNumber(20);
maxH.addNumber(50);
maxH.addNumber(10);
maxH.addNumber(30);

console.log("Max Heap values:", maxH.numbers);
console.log("extracted:", maxH.extractMax());
console.log("Max Heap after extraction:", maxH.numbers);
