const app = require('./app');
const sequelize = require('./src/config/db');
require('./src/models');

const port = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.sync();
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
    process.exitCode = 1;
  }
}

startServer();
