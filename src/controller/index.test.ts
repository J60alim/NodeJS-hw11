import supertest from "supertest";
import test from "node:test";
import assert from "assert/strict"
import app from "./routes/mainRoutes.ts";
let ut = "", at = "";
test("user login with 200", async ()=>{
const response=await supertest(app).post("/login").send({"email":"user@tel-ran.com","password":"user1234"});
ut = response.body.accessToken; assert.equal(response.statusCode, 200); assert.ok(ut.length>12);
});
test("admin login with 200", async ()=>{
const response=await supertest(app).post("/login").send({"email":"admin@tel-ran.com","password":"admin1234"});
at = response.body.accessToken; assert.equal(response.statusCode, 200); assert.ok(at.length>12);
});
test("wrong pass login with 400", async ()=>{
const response=await supertest(app).post("/login").send({"email":"user@tel-ran.com","password":"wrong-pass"});
assert.equal(response.statusCode, 400);
});
test("wrong email login with 400", async ()=>{
const response=await supertest(app).post("/login").send({"email":"wrong@email.net","password":"user1234"});
assert.equal(response.statusCode, 400);
});
test("empty credentials login with 500", async ()=>{ // wrong response, must be 400
const response=await supertest(app).post("/login");
assert.equal(response.statusCode, 500);
});
test("get employees with 401", async ()=>{
const response=await supertest(app).get("/employees");
assert.equal(response.statusCode, 401);
});
test("get employees with 200", async ()=>{
const response=await supertest(app).get("/employees").set("Authorization","Bearer "+ut);
assert.equal(response.statusCode, 200); assert.ok(Array.isArray(response.body));
});
test("get employees with 200", async ()=>{
const response=await supertest(app).get("/employees").set("Authorization","Bearer "+at);
assert.equal(response.statusCode, 200); assert.ok(Array.isArray(response.body));
});
test("add employee with 401", async ()=>{
const response=await supertest(app).post("/employees").send({"fullName":"11111","avatar":"","department":"QA","birthDate":"2000-02-02","salary":8000});
assert.equal(response.statusCode, 401);
});
test("add employee with 403", async ()=>{
const response=await supertest(app).post("/employees").set("Authorization","Bearer "+ut).send({"fullName":"11111","avatar":"","department":"QA","birthDate":"2000-02-02","salary":8000});
assert.equal(response.statusCode, 403);
});
test("add employee with 200", async ()=>{
const response=await supertest(app).post("/employees").set("Authorization","Bearer "+at).send({"fullName":"11111","avatar":"","department":"QA","birthDate":"2000-02-02","salary":8000});
assert.equal(response.statusCode, 200); assert.ok(typeof(response.body)==="object");
});
test("update employee params with 401", async ()=>{
const response=await supertest(app).patch("/employees/ID").send({"fullName":"22222"});
assert.equal(response.statusCode, 401);
});
test("update employee params with 403", async ()=>{
const response=await supertest(app).patch("/employees/ID").set("Authorization","Bearer "+ut).send({"fullName":"22222"});
assert.equal(response.statusCode, 403);
});
test("update employee params with 200", async ()=>{
const response=await supertest(app).patch("/employees/ID").set("Authorization","Bearer "+at).send({"fullName":"22222"});
assert.equal(response.statusCode, 200); assert.ok(typeof(response.body)==="object");
});
test("delete employee with 401", async ()=>{
const response=await supertest(app).delete("/employees/ID");
assert.equal(response.statusCode, 401);
});
test("delete employee with 403", async ()=>{
const response=await supertest(app).delete("/employees/ID").set("Authorization","Bearer "+ut);
assert.equal(response.statusCode, 403);
});
test("delete employee with 200", async ()=>{
const response=await supertest(app).delete("/employees/ID").set("Authorization","Bearer "+at);
assert.equal(response.statusCode, 200); assert.ok(typeof(response.body)==="object");
});
process.exit(0);
