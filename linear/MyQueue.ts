export class SimpleQueue {
    items: number[];

    constructor() {
        this.items = [];
    }

    insertElement(val: number) {
        this.items.push(val);
    }

    takeOut() {
        if(this.items.length > 0) {
            let first = this.items.shift();
            return first;
        } else {
            return null;
        }
    }
}

const waitingList = new SimpleQueue();
waitingList.insertElement(5);
waitingList.insertElement(10);
waitingList.insertElement(15);

let firstPerson = waitingList.takeOut();
console.log("first out is " + firstPerson);
console.log("next out is " + waitingList.takeOut());
