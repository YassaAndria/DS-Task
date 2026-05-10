class DoubleNodeItem {
    public data: number;
    public right: DoubleNodeItem | null;
    public left: DoubleNodeItem | null;

    constructor(val: number) {
        this.data = val;
        this.right = null;
        this.left = null;
    }
}

class TwoWayList {
    public startNode: DoubleNodeItem | null;
    public endNode: DoubleNodeItem | null;

    constructor() {
        this.startNode = null;
        this.endNode = null;
    }

    addLast(num: number) {
        let newNode = new DoubleNodeItem(num);

        if (this.startNode == null) {
            this.startNode = newNode;
            this.endNode = newNode;
        } else {
            if (this.endNode != null) {
                this.endNode.right = newNode;
                newNode.left = this.endNode;
                this.endNode = newNode;
            }
        }
    }

    showNormal() {
        let temp = this.startNode;
        let str = "";
        while (temp != null) {
            str = str + temp.data + " -> ";
            temp = temp.right;
        }
        console.log("Forward: " + str + "END");
    }

    showBackwards() {
        let temp = this.endNode;
        let str = "";
        while (temp != null) {
            str = str + temp.data + " -> ";
            temp = temp.left;
        }
        console.log("Reverse: " + str + "START");
    }
}

export default TwoWayList;

let myDL = new TwoWayList();
myDL.addLast(100);
myDL.addLast(200);
myDL.addLast(300);
myDL.showNormal();
myDL.showBackwards();
