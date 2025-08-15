import { Hono } from 'hono'

const app = new Hono()

async function authMiddleware(c: any, next:any) {
  if(c.request.header("Authorization")){
    // validate
    await next();
  } else {
    return c.text("its not going well");
  }

}

app.post('/', authMiddleware, async (c) => {
  const body = await c.req.json()
  console.log(body);
  console.log(c.req.header("Authorization"));
  console.log(c.req.query("param"));

  return c.text('Hello from 305 bby!')
})

export default app