/* 1) Hello Callback
Write a function that takes a callback and calls it with 'Hello from callback!'.
*/

type SayHelloFunction = (message: string) => void;

const helloCallback = (callback: SayHelloFunction) => {
  const message = "Hello from callback!";
  callback(message);
};

const callback = (message: string) => {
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
