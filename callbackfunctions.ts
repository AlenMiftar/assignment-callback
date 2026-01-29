/* 1) Hello Callback
Write a function that takes a callback and calls it with 'Hello from callback!'.
*/

type SayHelloFunction = (message: string) => void;

const helloCallback = (callback: SayHelloFunction): void => {
  const message = "Hello from callback!";
  callback(message);
};

const callback = (message: string): void => {
  console.log(message);
};

helloCallback(callback);

/* 2) Delayed Greeting
Make a function called sayHelloLater that waits 2 seconds, then calls a callback with 'Hi, I am late!'.
 */
type DisplayHello = (message: string) => void;

const sayHelloLater = (sayHelloCallback: DisplayHello) => {
  setTimeout(() => {
    const message = "Hi,I am late!";
    sayHelloCallback(message);
  }, 2000);
};

const sayHelloCallback = (message: string) => {
  console.log(message);
};

sayHelloLater(sayHelloCallback);

/* 3) Math Callback
Create a function that takes two numbers and a callback. The function should add the numbers and send the result to the callback.
*/

type DisplayAddNum = (num1: number, num2: number, result: number) => void;

const mathCallback = (
  num1: number,
  num2: number,
  addCallback: DisplayAddNum,
) => {
  const result = num1 + num2;
  addCallback(num1, num2, result);
};

const addCallback = (num1: number, num2: number, result: number) => {
  console.log(`The result of ${num1} + ${num2} = ${result}`);
};

mathCallback(65, 55, addCallback);

/*4) Uppercase Callback
Write a function that takes a string and a callback. The callback should return the string in uppercase.
*/
type displayString = (result: string) => void;

const stringToupperCase = (str: string, stringCallback: displayString) => {
  const result = str.toUpperCase();
  stringCallback(result);
};

const stringCallback = (result: string) => {
  console.log(result);
};

stringToupperCase("hello world!", stringCallback);

/*5) Pizza Order
Simulate ordering pizza. The function should wait 3 seconds and then call the callback with 'Your pizza is ready!'.
*/

type DisplayOrderStatus = (message: string) => void;

const orderPizza = (orderStatus: DisplayOrderStatus) => {
  console.log("I would like to order a kebab pizza with extra meat please!");
  setTimeout(() => {
    const message = "Your pizza is ready!";
    orderStatus(message);
  }, 3000);
};

const orderStatus = (message: string) => {
  console.log(message);
};

orderPizza(orderStatus);
