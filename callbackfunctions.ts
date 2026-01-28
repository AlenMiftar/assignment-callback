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
