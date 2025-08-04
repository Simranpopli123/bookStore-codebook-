const jsonServer = require('json-server');
const auth = require('json-server-auth');
const cors = require('cors');
const path = require('path');

const app = jsonServer.create();
const router = jsonServer.router('Data/db.json');
const middlewares = jsonServer.defaults();
  const rules = auth.rewriter(require('./Data/routes.json')); // <-- Load routes.json

  app.db = router.db;

app.use(cors());
app.use(jsonServer.bodyParser);
app.use(middlewares);
app.use(rules); // <-- Apply route rewriter before auth
app.use(auth);
app.use(router);

app.listen(8000, () => {
  console.log('JSON Server is running on http://localhost:8000');
});
