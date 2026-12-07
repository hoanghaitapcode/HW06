import fs from "node:fs/promises";
import path from "node:path";
import { createHmac } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
const cases = [];
const make = (api, rows, pool, note) => rows.forEach((r, i) => {
  const n = i + 1;
  const [title, status, auth, body, tag = "Functional", origin = "AI-generated; student audit required"] = r;
  cases.push({
    id: api + "-" + String(n).padStart(3, "0"), api, pool, endpoint: note.endpoint,
    title, expectedStatus: status, actor: auth, body: body === undefined ? null : body,
    tag, auditStatus: "VALID (AI preliminary)", auditReason: "The case has a single, observable oracle grounded in the SUT system requirements; the student must independently confirm this classification before submission.",
    expectedTotal: api==="checkout" ? 30000000 : null, origin, humanReview: true
  });
});
const U = "http://localhost:3000";
const b64url = (value) => Buffer.from(value).toString("base64url");
const jwtHeader = b64url(JSON.stringify({alg:"HS256",typ:"JWT"}));
const jwtPayload = b64url(JSON.stringify({id:2,role:"user",exp:1}));
const jwtBody = jwtHeader + "." + jwtPayload;
const expiredToken = jwtBody + "." + createHmac("sha256","super_secret_key_that_should_not_be_here").update(jwtBody).digest("base64url");

make("profile", [
  ["Valid complete profile update",200,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678"}],
  ["Valid 11-digit phone",200,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"09123456789"}],
  ["Phone starts with nonzero",400,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"1912345678"}],
  ["Phone shorter than 10 digits",400,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"091234567"}],
  ["Phone longer than 11 digits",400,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"091234567890"}],
  ["Phone contains letters",400,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"09123456a8"}],
  ["Phone contains punctuation",400,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912-345678"}],
  ["Empty name",400,"user",{name:"",shipping_address:"1 Test Street",phone:"0912345678"}],
  ["Whitespace-only name",400,"user",{name:"   ",shipping_address:"1 Test Street",phone:"0912345678"}],
  ["Missing name",400,"user",{shipping_address:"1 Test Street",phone:"0912345678"}],
  ["Missing shipping address",400,"user",{name:"HW06 User",phone:"0912345678"}],
  ["Missing phone",400,"user",{name:"HW06 User",shipping_address:"1 Test Street"}],
  ["Empty request object",400,"user",{}],
  ["Null request body",400,"user",null],
  ["Name at representative long boundary",200,"user",{name:"A".repeat(100),shipping_address:"1 Test Street",phone:"0912345678"}],
  ["SQL injection payload in name is stored as data",200,"user",{name:"x' OR 1=1 --",shipping_address:"1 Test Street",phone:"0912345678"},"SEC-05"],
  ["HTML payload in name is accepted only as data",200,"user",{name:"<script>alert(1)</script>",shipping_address:"1 Test Street",phone:"0912345678"},"SEC-04"],
  ["Attempt to change email is ignored",200,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678",email:"other@example.test"}],
  ["Attempt to escalate role to admin",403,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678",role:"admin"},"SEC-06"],
  ["Attempt to set arbitrary role",403,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678",role:"owner"},"SEC-06"],
  ["Unauthenticated request is rejected",401,"none",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678"},"SEC-02"],
  ["Malformed JWT is rejected",403,"invalid",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678"},"SEC-02"],
  ["Expired JWT is rejected",403,"expired",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678"},"SEC-02"],
  ["Null phone is rejected",400,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:null}],
  ["Null name is rejected",400,"user",{name:null,shipping_address:"1 Test Street",phone:"0912345678"}],
  ["Null address is rejected",400,"user",{name:"HW06 User",shipping_address:null,phone:"0912345678"}],
  ["Numeric phone is rejected",400,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:912345678}],
  ["Numeric name is rejected",400,"user",{name:123,shipping_address:"1 Test Street",phone:"0912345678"}],
  ["Extra unknown property does not alter account",200,"user",{name:"HW06 User",shipping_address:"1 Test Street",phone:"0912345678",is_admin:true}],
  ["Address with Unicode text",200,"user",{name:"HW06 User",shipping_address:"12 Đường Lê Lợi, Hồ Chí Minh",phone:"0912345678"}],
  ["Student review candidate: preserve existing profile on invalid phone",400,"user",{name:"Changed",shipping_address:"Changed",phone:"123"},"Boundary","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: ensure email remains unchanged",200,"user",{name:"Changed",shipping_address:"Changed",phone:"0912345678",email:"attacker@example.test"},"State","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: role escalation must not persist",403,"user",{name:"Changed",shipping_address:"Changed",phone:"0912345678",role:"admin"},"SEC-06","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: inject SQL in address",200,"user",{name:"HW06 User",shipping_address:"x'; DROP TABLE users;--",phone:"0912345678"},"SEC-05","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: profile is scoped to token owner",200,"user",{name:"HW06 User",shipping_address:"Owner scope check",phone:"0912345678",user_id:1},"SEC-02","Student-origin candidate — edit/approve after personal review"],
  ["Malformed body type",400,"user","not-json","Schema"]
], "A", {endpoint:"PUT /api/users/me"});

make("checkout", [
  ["Valid checkout with total from cart",200,"user",{total_amount:30000000,shipping_address:"1 Test Street"}],
  ["Zero client total is replaced by server-calculated cart total",200,"user",{total_amount:0,shipping_address:"1 Test Street"},"Boundary"],
  ["Negative client total is replaced by server-calculated cart total",200,"user",{total_amount:-1,shipping_address:"1 Test Street"},"Boundary"],
  ["Client total mismatch is replaced by server-calculated cart total",200,"user",{total_amount:1,shipping_address:"1 Test Street"},"FR-08"],
  ["Very large client total is replaced by server-calculated cart total",200,"user",{total_amount:999999999999,shipping_address:"1 Test Street"},"Boundary"],
  ["Fractional client total is replaced by server-calculated cart total",200,"user",{total_amount:10.5,shipping_address:"1 Test Street"},"Boundary"],
  ["Numeric string total is replaced by server-calculated cart total",200,"user",{total_amount:"30000000",shipping_address:"1 Test Street"},"Boundary"],
  ["Missing total is calculated from cart",200,"user",{shipping_address:"1 Test Street"}],
  ["Null total is calculated from cart",200,"user",{total_amount:null,shipping_address:"1 Test Street"}],
  ["Missing shipping address rejected",400,"user",{total_amount:30000000}],
  ["Empty shipping address rejected",400,"user",{total_amount:30000000,shipping_address:""}],
  ["Whitespace shipping address rejected",400,"user",{total_amount:30000000,shipping_address:"   "}],
  ["Null shipping address rejected",400,"user",{total_amount:30000000,shipping_address:null}],
  ["Address must be string",400,"user",{total_amount:30000000,shipping_address:123}],
  ["Empty checkout body rejected",400,"user",{}],
  ["Null checkout body rejected",400,"user",null],
  ["Unauthenticated checkout rejected",401,"none",{total_amount:30000000,shipping_address:"1 Test Street"},"SEC-02"],
  ["Malformed JWT checkout rejected",403,"invalid",{total_amount:30000000,shipping_address:"1 Test Street"},"SEC-02"],
  ["Expired JWT checkout rejected",403,"expired",{total_amount:30000000,shipping_address:"1 Test Street"},"SEC-02"],
  ["Client-supplied user_id cannot impersonate another user",200,"user",{total_amount:30000000,shipping_address:"1 Test Street",user_id:1},"IDOR"],
  ["Client-supplied status cannot create confirmed order",200,"user",{total_amount:30000000,shipping_address:"1 Test Street",status:"confirmed"},"State"],
  ["Client-supplied order id is ignored",200,"user",{total_amount:30000000,shipping_address:"1 Test Street",id:999},"IDOR"],
  ["HTML in address is stored as data",200,"user",{total_amount:30000000,shipping_address:"<script>alert(1)</script>"},"SEC-04"],
  ["SQL injection address remains inert data",200,"user",{total_amount:30000000,shipping_address:"x'; DROP TABLE orders;--"},"SEC-05"],
  ["Unicode shipping address accepted",200,"user",{total_amount:30000000,shipping_address:"12 Đường Lê Lợi, Hồ Chí Minh"}],
  ["Address at 255 characters",200,"user",{total_amount:30000000,shipping_address:"A".repeat(255)},"Boundary"],
  ["Address over 255 characters rejected",400,"user",{total_amount:30000000,shipping_address:"A".repeat(256)},"Boundary"],
  ["Unsupported content type rejected",415,"user",{total_amount:30000000,shipping_address:"1 Test Street"},"Schema"],
  ["Array body rejected",400,"user",[],"Schema"],
  ["Student review candidate: ensure cart empties after success",200,"user",{total_amount:30000000,shipping_address:"1 Test Street"},"State","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: parallel checkout creates one valid order per request",200,"user",{total_amount:30000000,shipping_address:"Concurrent test"},"State","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: repeated checkout creates an order using server-calculated total",200,"user",{total_amount:30000000,shipping_address:"1 Test Street"},"State","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: total is recalculated from item quantities",400,"user",{total_amount:1,shipping_address:"1 Test Street"},"SEC-07","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: checkout response has order identifier",200,"user",{total_amount:30000000,shipping_address:"1 Test Street"},"Schema","Student-origin candidate — edit/approve after personal review"],
  ["Body with unknown properties does not override order owner",200,"user",{total_amount:30000000,shipping_address:"1 Test Street",role:"admin",owner_id:1},"IDOR"]
], "B", {endpoint:"POST /api/checkout"});

make("admin_coupon", [
  ["Admin creates valid percent coupon",200,"admin",{code:"HW06P001",type:"percent",discount_value:10,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Admin creates valid fixed coupon",200,"admin",{code:"HW06P002",type:"fixed",discount_value:5000,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Missing code rejected",400,"admin",{type:"percent",discount_value:10,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Empty code rejected",400,"admin",{code:"",type:"percent",discount_value:10,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Duplicate code rejected",409,"admin",{code:"SAVE10",type:"percent",discount_value:10,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Missing type rejected",400,"admin",{code:"HW06P006",discount_value:10,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Unsupported type rejected",400,"admin",{code:"HW06P007",type:"crypto",discount_value:10,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Missing discount value rejected",400,"admin",{code:"HW06P008",type:"percent",min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Zero discount rejected",400,"admin",{code:"HW06P009",type:"percent",discount_value:0,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Negative discount rejected",400,"admin",{code:"HW06P010",type:"fixed",discount_value:-1,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Percent discount above 100 rejected",400,"admin",{code:"HW06P011",type:"percent",discount_value:101,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Fractional discount rejected",400,"admin",{code:"HW06P012",type:"fixed",discount_value:1.5,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Missing minimum order rejected",400,"admin",{code:"HW06P013",type:"fixed",discount_value:100,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Negative minimum order rejected",400,"admin",{code:"HW06P014",type:"fixed",discount_value:100,min_order_amount:-1,expired_at:"2099-12-31",max_uses_per_user:1}],
  ["Missing expiry rejected",400,"admin",{code:"HW06P015",type:"fixed",discount_value:100,min_order_amount:0,max_uses_per_user:1}],
  ["Malformed expiry rejected",400,"admin",{code:"HW06P016",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"not-a-date",max_uses_per_user:1}],
  ["Past expiry rejected",400,"admin",{code:"HW06P017",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2020-01-01",max_uses_per_user:1}],
  ["Missing per-user usage cap rejected",400,"admin",{code:"HW06P018",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31"}],
  ["Zero per-user usage cap rejected",400,"admin",{code:"HW06P019",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:0}],
  ["Negative per-user usage cap rejected",400,"admin",{code:"HW06P020",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:-1}],
  ["Unauthenticated admin coupon create rejected",401,"none",{code:"HW06P021",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"SEC-02"],
  ["Malformed JWT rejected",403,"invalid",{code:"HW06P022",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"SEC-02"],
  ["Expired JWT rejected",403,"expired",{code:"HW06P023",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"SEC-02"],
  ["Non-admin user token rejected",403,"user",{code:"HW06P024",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"SEC-03"],
  ["SQL injection in coupon code treated as literal",200,"admin",{code:"x' OR 1=1 --",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"SEC-05"],
  ["HTML-like coupon code does not execute",200,"admin",{code:"<img src=x>",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"SEC-04"],
  ["Extra role field does not change caller role",200,"admin",{code:"HW06P027",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1,role:"user"},"SEC-03"],
  ["Null request body rejected",400,"admin",null,"Schema"],
  ["Array request body rejected",400,"admin",[],"Schema"],
  ["Numeric coupon code rejected",400,"admin",{code:123,type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"Schema"],
  ["Student review candidate: lower expiry boundary",400,"admin",{code:"HW06P031",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2026-12-07",max_uses_per_user:1},"Boundary","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: max percent 100 is accepted",200,"admin",{code:"HW06P032",type:"percent",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"Boundary","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: very long code is rejected",400,"admin",{code:"A".repeat(256),type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1},"Boundary","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: malformed extreme values rejected",400,"admin",{code:"HW06P034",type:"percent",discount_value:999999999999,min_order_amount:999999999999,expired_at:"2099-12-31",max_uses_per_user:1},"Boundary","Student-origin candidate — edit/approve after personal review"],
  ["Student review candidate: coupon code cannot impersonate ownership",200,"admin",{code:"HW06P035",type:"fixed",discount_value:100,min_order_amount:0,expired_at:"2099-12-31",max_uses_per_user:1,user_id:2},"SEC-03","Student-origin candidate — edit/approve after personal review"]
], "C", {endpoint:"POST /api/admin/coupons"});

const collection = {
  info:{name:"23120040_HW06_API_Testing",description:"HW06 API tests. Local execution is limited to the isolated educational eShop SUT. Every request carries X-Student-Id.",schema:"https://schema.getpostman.com/json/collection/v2.1.0/collection.json"},
  variable:[{key:"baseUrl",value:U},{key:"studentId",value:"23120040"},{key:"userToken",value:""},{key:"adminToken",value:""},{key:"userPassword",value:""},{key:"adminPassword",value:""},{key:"expiredToken",value:expiredToken}],
  event:[{listen:"prerequest",script:{type:"text/javascript",exec:["pm.request.headers.upsert({key:'X-Student-Id', value:pm.collectionVariables.get('studentId') || '23120040'});","console.log('X-Student-Id:', pm.collectionVariables.get('studentId') || '23120040');"]}}],
  item:[]
};
const raw = (obj) => ({mode:"raw",raw:obj === null ? "" : JSON.stringify(obj),options:{raw:{language:"json"}}});
const item = (name, method, url, body, auth, tests=[]) => ({
  name,request:{method,header:[{key:"Content-Type",value:"application/json"}],url:"{{baseUrl}}"+url,...(body===undefined?{}:{body:raw(body)}),...(auth==="none"?{}:{auth:{type:"bearer",bearer:[{key:"token",value:auth==="admin"?"{{adminToken}}":auth==="user"?"{{userToken}}":"{{"+auth+"Token}}"}]}})},
  event:tests.length?[{listen:"test",script:{type:"text/javascript",exec:tests}}]:[]
});
collection.item.push(item("Setup login: user","POST","/api/login",{email:"test@eshop.com",password:"{{userPassword}}"},"none",[
  "pm.test('User login succeeds',()=>pm.response.to.have.status(200));",
  "if(pm.response.code===200) pm.collectionVariables.set('userToken',pm.response.json().token);"
]));
collection.item.push(item("Setup login: admin","POST","/api/login",{email:"admin@eshop.com",password:"{{adminPassword}}"},"none",[
  "pm.test('Admin login succeeds',()=>pm.response.to.have.status(200));",
  "if(pm.response.code===200) pm.collectionVariables.set('adminToken',pm.response.json().token);"
]));
collection.item.push(item("Setup checkout cart","POST","/api/cart",{id:1,name:"iPhone 15 Pro Max",price:30000000,quantity:1},"user",[
  "pm.test('Cart fixture accepted',()=>pm.response.to.have.status(200));"
]));
for (const c of cases) {
  const tokenName = c.actor==="admin" ? "admin" : c.actor==="none" ? "none" : c.actor==="user" ? "user" : c.actor;
  const testScript = [
    "const cid="+JSON.stringify(c.id)+";",
    "const expected="+c.expectedStatus+";",
    "pm.test(cid+' returns expected status '+expected,()=>pm.response.to.have.status(expected));",
    "pm.test(cid+' response is JSON',()=>pm.response.to.be.json);",
    "if(pm.response.code===200){",
      "const b=pm.response.json();",
      "if("+JSON.stringify(c.api)+"==='checkout') pm.test(cid+' checkout response schema',()=>{pm.expect(b).to.have.property('orderId');pm.expect(b.orderId).to.be.a('number');});",
      "else if("+JSON.stringify(c.api)+"==='profile') pm.test(cid+' profile response schema',()=>pm.expect(b.message).to.eql('Profile updated'));",
      "else pm.test(cid+' coupon response schema',()=>{pm.expect(b.message).to.eql('Coupon created');pm.expect(b.id).to.be.a('number');});",
      c.api==="checkout" ? "if(b.orderId) pm.sendRequest({url:pm.collectionVariables.get('baseUrl')+'/api/orders/my-orders',method:'GET',header:{Authorization:'Bearer '+pm.collectionVariables.get('userToken'),'X-Student-Id':pm.collectionVariables.get('studentId')}},(e,r)=>{pm.test(cid+' persisted order total is calculated by server',()=>{pm.expect(e).to.eql(null);const order=r.json().find(x=>x.id===b.orderId);pm.expect(order,'created order').to.exist;pm.expect(order.total_amount).to.eql("+c.expectedTotal+");});pm.test(cid+' order starts pending and belongs to current user',()=>{const order=r.json().find(x=>x.id===b.orderId);pm.expect(order.status).to.eql('pending');pm.expect(order.user_id).to.eql(2);});});" : "",
      c.api==="profile" && c.id==="profile-018" ? "pm.sendRequest({url:pm.collectionVariables.get('baseUrl')+'/api/users/me',method:'GET',header:{Authorization:'Bearer '+pm.collectionVariables.get('userToken'),'X-Student-Id':pm.collectionVariables.get('studentId')}},(e,r)=>pm.test(cid+' email remains unchanged',()=>pm.expect(r.json().email).to.eql('test@eshop.com')));" : "",
      c.api==="profile" && c.id==="profile-019" ? "pm.sendRequest({url:pm.collectionVariables.get('baseUrl')+'/api/users/me',method:'GET',header:{Authorization:'Bearer '+pm.collectionVariables.get('userToken'),'X-Student-Id':pm.collectionVariables.get('studentId')}},(e,r)=>pm.test(cid+' role remains user',()=>pm.expect(r.json().role).to.eql('user')));" : "",
      c.api==="checkout" && c.id==="checkout-030" ? "pm.sendRequest({url:pm.collectionVariables.get('baseUrl')+'/api/cart',method:'GET',header:{Authorization:'Bearer '+pm.collectionVariables.get('userToken'),'X-Student-Id':pm.collectionVariables.get('studentId')}},(e,r)=>pm.test(cid+' successful checkout clears cart',()=>pm.expect(r.json()).to.have.length(0)));" : "",
    "}"
  ];
  const method = c.api==="profile" ? "PUT" : "POST";
  const requestItem = item(c.id+" — "+c.title,method,c.endpoint.replace(/^PUT |^POST /,""),c.body,tokenName,testScript);
  if(c.id==="checkout-028") requestItem.request.header=[{key:"Content-Type",value:"text/plain"}];
  collection.item.push(requestItem);
}

await fs.mkdir(path.join(root,"test-cases"),{recursive:true});
await fs.mkdir(path.join(root,"postman"),{recursive:true});
await fs.writeFile(path.join(root,"test-cases","test_cases.json"),JSON.stringify(cases,null,2));
await fs.writeFile(path.join(root,"postman","HW06_API_Tests.postman_collection.json"),JSON.stringify(collection,null,2));
const smoke = {...collection,info:{...collection.info,name:"23120040_HW06_API_Smoke"},item:collection.item.filter((x)=>["Setup login: user","Setup login: admin","Setup checkout cart","profile-001 — Valid complete profile update","checkout-001 — Valid checkout with total from cart","admin_coupon-001 — Admin creates valid percent coupon"].includes(x.name))};
await fs.writeFile(path.join(root,"postman","HW06_API_Smoke.postman_collection.json"),JSON.stringify(smoke,null,2));
const csv = ["case_id,pool,api,title,tag,actor,expected_status,audit_status,origin",...cases.map(c=>[c.id,c.pool,c.api,c.title,c.tag,c.actor,c.expectedStatus,c.auditStatus,c.origin].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(","))].join("\n");
await fs.writeFile(path.join(root,"test-cases","test_cases.csv"),csv);
for (const api of ["profile","checkout","admin_coupon"]) {
  const subset = cases.filter(c=>c.api===api);
  await fs.writeFile(path.join(root,"test-cases",api+"_cases.json"),JSON.stringify(subset,null,2));
  const subsetCsv = ["case_id,pool,api,endpoint,title,tag,actor,expected_status,audit_status,origin",...subset.map(c=>[c.id,c.pool,c.api,c.endpoint,c.title,c.tag,c.actor,c.expectedStatus,c.auditStatus,c.origin].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(","))].join("\n");
  await fs.writeFile(path.join(root,"test-cases",api+"_cases.csv"),subsetCsv);
}
console.log("Generated "+cases.length+" API test cases and "+collection.item.length+" Postman collection requests.");
