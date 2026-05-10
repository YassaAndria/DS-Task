class MyStackData {
    public elements: Array<number>;

    constructor() {
        this.elements = new Array<number>();
    }

    addTop(item: number) {
        this.elements.push(item);
    }

    removeTop() {
        let lastOne = this.elements.pop();
        return lastOne;
    }

    getTop() {
        let size = this.elements.length;
        if(size === 0) {
            return undefined;
        }
        return this.elements[size - 1];
    }
}

export default MyStackData;

let myStk = new MyStackData();
myStk.addTop(10);
myStk.addTop(20);
myStk.addTop(30);

console.log("popped:", myStk.removeTop());
console.log("current top:", myStk.getTop());
