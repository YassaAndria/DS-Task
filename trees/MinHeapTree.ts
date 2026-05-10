class SmallestOnTopHeap {
    public list: Array<number>;

    constructor() {
        this.list = [];
    }

    pushVal(val: number) {
        this.list.push(val);
        this.bubbleUp();
    }

    bubbleUp() {
        let currentIndex = this.list.length - 1;

        while (currentIndex > 0) {
            let parentIndex = Math.floor((currentIndex - 1) / 2);

            if (this.list[currentIndex] < this.list[parentIndex]) {
                let temp = this.list[currentIndex];
                this.list[currentIndex] = this.list[parentIndex];
                this.list[parentIndex] = temp;
                
                currentIndex = parentIndex;
            } else {
                break;
            }
        }
    }

    popVal() {
        if (this.list.length == 0) {
            return undefined;
        }

        if (this.list.length == 1) {
            let single = this.list.pop();
            return single;
        }

        let top = this.list[0];
        let last = this.list.pop();

        if (last !== undefined) {
            this.list[0] = last;
            this.trickleDown();
        }

        return top;
    }

    trickleDown() {
        let i = 0;

        while (true) {
            let leftIdx = (2 * i) + 1;
            let rightIdx = (2 * i) + 2;
            let smallestIdx = i;

            if (leftIdx < this.list.length && this.list[leftIdx] < this.list[smallestIdx]) {
                smallestIdx = leftIdx;
            }
            if (rightIdx < this.list.length && this.list[rightIdx] < this.list[smallestIdx]) {
                smallestIdx = rightIdx;
            }

            if (smallestIdx !== i) {
                let t = this.list[i];
                this.list[i] = this.list[smallestIdx];
                this.list[smallestIdx] = t;

                i = smallestIdx;
            } else {
                break;
            }
        }
    }
}

export default SmallestOnTopHeap;

let minH = new SmallestOnTopHeap();
minH.pushVal(10);
minH.pushVal(5);
minH.pushVal(15);
minH.pushVal(1);

console.log("Heap array looks like:", minH.list);
console.log("Popped smallest:", minH.popVal());
console.log("Heap array now:", minH.list);
