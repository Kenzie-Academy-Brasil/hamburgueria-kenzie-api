const crypto = require("crypto");
const jsonServer = require("json-server");
// The library ships a public, hardcoded JWT key. Replace it before loading the auth module.
require("json-server-auth/dist/constants").JWT_SECRET_KEY = crypto.randomBytes(32).toString("hex");
const auth = require("json-server-auth");
const cors = require("cors");
const port = process.env.PORT || 3001;

const app = jsonServer.create();
const router = jsonServer.router("db.json");

app.db = router.db;

const rules = auth.rewriter({
  users: 600,
  products: 440
});

app.use(cors());
// Allow only the documented routes. json-server exposes the whole database on /db, and
// json-server-auth lets the caller pick the permission in the URL (e.g. /444/users).
const allowed = /^\/(register|signup|signin|login|(users|products)(\/\d+)?)\/?$/;
app.use((req, res, next) => (allowed.test(req.path) ? next() : res.status(404).json({})));
app.use(rules);
app.use(auth);
app.use(router);
app.listen(port);

console.log("Server is running on port:", port);
