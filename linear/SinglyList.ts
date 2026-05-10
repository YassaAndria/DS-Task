class SingleListItem {
    valueData: number;
    nextNode: SingleListItem | null;

    constructor(data: number) {
        this.valueData = data;
        this.nextNode = null;
    }
}

export class BasicLinkedList {
    first: SingleListItem | null;

    constructor() {
        this.first = null;
    }

    addBack(num: number) {
        let newItem = new SingleListItem(num);
        if (this.first === null) {
            this.first = newItem;
        } else {
            let pointer = this.first;
            while (pointer.nextNode !== null) {
                pointer = pointer.nextNode;
            }
            pointer.nextNode = newItem;
        }
    }

    addFront(num: number) {
        let newItem = new SingleListItem(num);
        newItem.nextNode = this.first;
        this.first = newItem;
    }

    displayAll() {
        let p = this.first;
        let outputText = "";
        for (; p !== null; p = p.nextNode) {
            outputText = outputText + p.valueData + ", ";
        }
        console.log("List contains: [" + outputText + "]");
    }

    deleteStart() {
        if (this.first !== null) {
            this.first = this.first.nextNode;
        }
    }

    deleteEnd() {
        if (this.first === null) {
            return;
        }
        if (this.first.nextNode === null) {
            this.first = null;
        } else {
            let curr = this.first;
            while (curr.nextNode !== null && curr.nextNode.nextNode !== null) {
                curr = curr.nextNode;
            }
            curr.nextNode = null;
        }
    }

    putAtPosition(val: number, pos: number) {
        if (pos == 0) {
            this.addFront(val);
            return;
        }

        let curr = this.first;
        let count = 0;

        while (curr !== null) {
            if (count == pos - 1) {
                let temp = new SingleListItem(val);
                temp.nextNode = curr.nextNode;
                curr.nextNode = temp;
                break;
            }
            curr = curr.nextNode;
            count = count + 1;
        }
    }

    deleteAtPosition(pos: number) {
        if (this.first == null) return;

        if (pos == 0) {
            this.first = this.first.nextNode;
            return;
        }

        let curr = this.first;
        let count = 0;

        while (curr !== null && curr.nextNode !== null) {
            if (count == pos - 1) {
                curr.nextNode = curr.nextNode.nextNode;
                break;
            }
            curr = curr.nextNode;
            count++;
        }
    }
}

let myLinkedList = new BasicLinkedList();
myLinkedList.addBack(10);
myLinkedList.addBack(20);
myLinkedList.addBack(30);
myLinkedList.displayAll();
myLinkedList.addFront(5);
myLinkedList.displayAll();
myLinkedList.deleteStart();
myLinkedList.displayAll();
myLinkedList.deleteEnd();
myLinkedList.displayAll();
