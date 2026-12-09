function sayHello(callerName = 'World') {
  const message = `Hello, ${callerName}! Message delivered from hello-world library.`;
  console.log(message);
  return message;
}

if (require.main === module) {
  sayHello(process.argv[2] || 'World');
}

module.exports = { sayHello };
