const { test }=require('node:test');
const assert=require('node:assert/strict');
const {loader}=require('./negotiation-loader.cjs');
const load=loader();
const {bundleLines,bundleStockError}=load('lib/bundleSelection.ts');
const {scentAdvice}=load('lib/scentAdvice.ts');
const {products,getProductById}=load('lib/products.ts');
test('requires two valid scents and groups identical picks',()=>{
 assert.equal(bundleLines('rank','').length,0);
 assert.equal(bundleLines('rank','invalid').length,0);
 assert.equal(JSON.stringify(bundleLines('rank','rank')),JSON.stringify([{productId:'rank',quantity:2}]));
 assert.equal(bundleLines('rank','syra').length,2);
});
test('checks combined demand, including existing cart items and disabled stock',()=>{
 const one=()=>({available:true,maxQuantity:1});
 assert.match(bundleStockError(bundleLines('rank','rank'),[],one),/quantity/);
 assert.equal(bundleStockError(bundleLines('rank','syra'),[],one),'');
 assert.match(bundleStockError(bundleLines('rank','syra'),[{productId:'rank',quantity:1}],one),/quantity/);
 assert.match(bundleStockError(bundleLines('rank','syra'),[],()=>({available:false,maxQuantity:20})),/unavailable/);
 assert.equal(bundleStockError(bundleLines('rank','rank'),[{productId:'syra',quantity:1}],()=>({available:true,maxQuantity:2})), '');
});
test('every fragrance has usable buying advice and a real alternative',()=>{
 for(const product of products){const advice=scentAdvice[product.id];assert.ok(advice?.choose && advice?.consider);assert.ok(getProductById(advice.alternative));assert.notEqual(advice.alternative,product.id);}
});
