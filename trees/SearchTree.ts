class NodeForTree {
    public dataVal: number;
    public leftChild: NodeForTree | null;
    public rightChild: NodeForTree | null;

    constructor(val: number) {
        this.dataVal = val;
        this.leftChild = null;
        this.rightChild = null;
    }
}

class MySearchTree {
    public rootNode: NodeForTree | null;

    constructor() {
        this.rootNode = null;
    }

    addNew(num: number) {
        if (this.rootNode == null) {
            this.rootNode = new NodeForTree(num);
        } else {
            this.putNode(this.rootNode, num);
        }
    }

    putNode(current: NodeForTree, num: number) {
        if (num < current.dataVal) {
            if (current.leftChild == null) {
                current.leftChild = new NodeForTree(num);
            } else {
                this.putNode(current.leftChild, num);
            }
        } else {
            if (current.rightChild == null) {
                current.rightChild = new NodeForTree(num);
            } else {
                this.putNode(current.rightChild, num);
            }
        }
    }

    printInOrderTree() {
        console.log("Printing Tree:");
        this.doInOrder(this.rootNode);
    }

    doInOrder(node: NodeForTree | null) {
        if (node != null) {
            this.doInOrder(node.leftChild);
            console.log(" - " + node.dataVal);
            this.doInOrder(node.rightChild);
        }
    }
}

export default MySearchTree;

let myT = new MySearchTree();
myT.addNew(50);
myT.addNew(30);
myT.addNew(70);
myT.addNew(20);
myT.addNew(40);
myT.printInOrderTree();
