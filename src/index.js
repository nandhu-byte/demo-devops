const cowsay = require('cowsay');

function createMessage(name = 'DevOps learner') {
  return cowsay.say({
    text: `Hello, ${name}! Your Node.js dependency works.`,
    e: 'oO',
    T: 'U '
  });
}

if (require.main === module) {
  console.log(createMessage());
}

module.exports = { createMessage };
