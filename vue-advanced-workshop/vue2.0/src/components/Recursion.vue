<template>
  <div>递归定义数据结构</div>
</template>
<script>
import _ from "lodash";
const arr3 = [1,2,3,4,5,6,7,8,9];
export default {
    data() {
        return {
            arr: [1,2,3,4,5,6,7,8,9],
            arr2: [1,2,3,4,5,6,7,8,9],
            church: []
        }
    },
    mounted() {
        // console.log('---递归求和---', this.sum(this.arr))
        this.getInit()
    },
    methods: {
        sum(arr) {
            if (_.isEmpty(arr)) return 0;
            return arr[0] + this.sum(_.tail(arr));
        },
        getInit() {
            class Person {
                constructor(firstname, lastname, ssn) {
                    this._firstname = firstname;
                    this._lastname = lastname;
                    this._ssn = ssn;
                    this._address = null;
                    this._birthYear = null;
                }
                get ssn() {
                    return this._ssn;
                }
                get firstname() {
                    return this._firstname;
                }
                get lastname() {
                    return this._lastname;
                }
                get address() {
                    return this._address;
                }
                get birthYear() {
                    return this._birthYear;
                }
                set birthYear(year) {
                    this._birthYear = year;
                }
                set address(addr){
                    this._address = addr;
                }
                toString() {
                    return `Person(${this._firstname}, ${this._lastname})`;
                }
            }
            class Node {
                static endregion = 0
                constructor(val) {
                    this._val = val;
                    this._parent = null;
                    this._children = [];
                }
                isRoot() {
                    return isValid(this._parent);
                }
                get children() {
                    return this._children;
                }
                hasChildren() {
                    return this._children.length > 0;
                }
                get value() {
                    return this._val;
                }
                set value(val) {
                    this._val = val;
                }
                append(child) {
                    child._parent = this;
                    this._children.push(child);
                    return this;
                }
                toString() {
                    return `Node (val: ${this._val}, children:${this._children.length})`;
                }
            }
            class Tree {
                constructor(root) {
                    this._root = root;
                }
                static map(node, fn, tree = null) {
                    node.value = fn(node.value);
                    if(tree === null) {
                        tree = new Tree(node);
                    }
                    if(node.hasChildren()) {
                        _.map(node.children, function (child) {
                            Tree.map(child, fn, tree);
                        });
                    }
                    return tree;
                }
                get root() {
                    return this._root;
                }
            }
            const church = new Node(new Person('', 'Church', '111-11-1111'));
            const rosser = new Node(new Person('', 'Rosser', '111-11-1111'));
            const turing = new Node(new Person('', 'Turing', '111-11-1111'));
            const kleene = new Node(new Person('', 'Kleene', '111-11-1111'));
            const nelson = new Node(new Person('', 'Nelson', '111-11-1111'));
            const constable = new Node(new Person('', 'Constable', '111-11-1111'));
            const mendelson = new Node(new Person('', 'Mendelson', '111-11-1111'));
            const gandy = new Node(new Person('', 'Gandy', '111-11-1111'));
            church.append(rosser).append(turing).append(kleene);
            kleene.append(nelson).append(constable);
            turing.append(mendelson).append(gandy);
            console.log(church.value, Node.endregion)
            // console.log(church._children)
            // console.log(this.arr)
            // console.log(this.arr2)
            // console.log(arr3)
            console.log(church.toString());
            console.log(Tree.map(church, p=> p._lastname));
        }
    }
}
</script>
