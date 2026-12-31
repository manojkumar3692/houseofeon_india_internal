const {test}=require('node:test');
const assert=require('node:assert/strict');
const {loader}=require('./negotiation-loader.cjs');
const activeTime=Date.parse('2026-12-31T12:00:00+05:30');
class SaleDate extends Date {static now(){return activeTime;}}
const load=loader({}, {}, {Date:SaleDate});
const {newYearDiscount,isNewYearActive,NEW_YEAR_END,NEW_YEAR_START}=load('lib/newYear.ts');
const {calculateCouponDiscount}=load('lib/coupons.ts');
const {calculateOrder}=load('lib/order.ts');
const {products}=load('lib/products.ts');
test('all 50ML fragrances cost exactly 699 after 2027',()=>{
 for(const product of products){const items=[{productId:product.id,quantity:1}];const result=calculateCouponDiscount({code:' 2027 ',subtotal:999,items});assert.equal(result.valid,true);assert.equal(calculateOrder(items).total-result.discount,699);}
});
test('mixed and same-product bundles end at 699 per bottle, never stack discounts',()=>{
 for(const items of [[{productId:products[0].id,quantity:2}],[{productId:products[0].id,quantity:1},{productId:products[1].id,quantity:2}]]){
 const order=calculateOrder(items);const result=calculateCouponDiscount({code:'2027',subtotal:order.total,hasBundleLine:true,items});assert.equal(result.valid,true);assert.equal(order.total-result.discount,699*items.reduce((s,i)=>s+i.quantity,0));
 }
});
test('trial packs, unknown products, invalid quantities and absent items rejected',()=>{
 for(const items of [undefined,[],[{productId:'trial-pack',quantity:1}],[{productId:'nope',quantity:1}],[{productId:products[0].id,quantity:21}],[{productId:products[0].id,quantity:1.5}]]) assert.equal(newYearDiscount(items).valid,false);
});
test('client subtotal cannot manufacture a 2027 discount',()=>{
 const items=[{productId:products[0].id,quantity:1}];assert.equal(calculateCouponDiscount({code:'2027',subtotal:999999,items}).discount,300);
});
test('order API recalculates the charged amount and rejects expiry before payment creation',async()=>{
 const charged=[]; const saved=[];
 class Razorpay { orders={create:async input=>{charged.push(input);return {id:'order_test'};}}; }
 const overrides={'next/server':{NextResponse:Response},razorpay:Razorpay,'@/lib/supabaseAdmin':{getSupabaseAdmin:()=>({from:()=>({insert:async row=>{saved.push(row);return {error:null};}})})},'@/lib/inventoryServer':{reserveInventory:async()=>true,releaseInventoryReservation:async()=>{}}};
 const body={customer:{name:'Test Buyer',phone:'9876543210',email:'test@example.com',address:'Test address street',city:'Chennai',state:'Tamil Nadu',pincode:'600001'},items:[{productId:products[0].id,quantity:2}],couponCode:''};
 const request=()=>new Request('https://store.test/api/orders/create',{method:'POST',body:JSON.stringify(body)});
 const api=loader(overrides,{RAZORPAY_KEY_ID:'test',RAZORPAY_KEY_SECRET:'test'},{Date:SaleDate})('app/api/orders/create/route.ts').POST;
 assert.equal((await api(request())).status,200);assert.equal(charged[0].amount,139800);assert.equal(saved[0].coupon_code,'2027');
 body.couponCode='EON20';
 body.items=[{productId:'rank',quantity:1}];
 assert.equal((await api(request())).status,200);
 assert.equal(charged[1].amount,69900);
 assert.equal(saved[1].coupon_code,'2027');
 body.couponCode='2027';
 class ExpiredDate extends Date {static now(){return NEW_YEAR_END;}}
 const expired=loader(overrides,{RAZORPAY_KEY_ID:'test',RAZORPAY_KEY_SECRET:'test'},{Date:ExpiredDate})('app/api/orders/create/route.ts').POST;
 assert.equal((await expired(request())).status,400);assert.equal(charged.length,2);
});

test('promotion runs only on the four specified dates in India',()=>{
 assert.equal(NEW_YEAR_START,Date.parse('2026-12-30T18:30:00Z'));
 assert.equal(NEW_YEAR_END,Date.parse('2027-01-03T18:30:00Z'));
 assert.equal(isNewYearActive(NEW_YEAR_START-1),false);
 assert.equal(isNewYearActive(NEW_YEAR_START),true);
 assert.equal(isNewYearActive(NEW_YEAR_END-1),true);
 assert.equal(isNewYearActive(NEW_YEAR_END),false);
});
