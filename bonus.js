const createCounter = function (init) {
  let c = init;
  const increment = () => ++c;
  const decrement = () => --c;
  const reset = () => (c = init);
  return { increment, decrement, reset };
};
const counter = createCounter(200);
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.increment());
console.log(counter.reset());
console.log(counter.increment());
console.log(counter.reset());
console.log(counter.increment());
//=================================================
/*
const createCounter = function (init) {
  const counter = new counterClass(init);
  return counter;
};
class counterClass {
  constructor(init) {
    this.init = init;
    this.c = init;
  }
  increment = () => ++this.c;
  decrement = () => --this.c;
  reset = () => (this.c = this.init);
}
*/