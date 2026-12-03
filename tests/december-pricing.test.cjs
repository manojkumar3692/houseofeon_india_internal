const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loader } = require('./negotiation-loader.cjs');
const load = loader();
const { calculateOrder } = load('lib/order.ts');
const { calculateCouponDiscount } = load('lib/coupons.ts');
const { formatINR } = load('lib/money.ts');

test('same-scent and mixed-scent pairs charge exactly INR1399 with no stacked coupon', () => {
  for (const items of [[{productId:'rank',quantity:2}], [{productId:'rank',quantity:1},{productId:'syra',quantity:1}]]) {
    const order = calculateOrder(items);
    assert.equal(order.amountInPaise,139900);
    assert.equal(order.items.reduce((n,i)=>n+i.lineTotal,0),1399);
    assert.equal(calculateCouponDiscount({code:'EON20',subtotal:order.total,hasBundleLine:order.hasBundleLine}).valid,false);
    assert.equal(order.items[0].price,699.5);
  }
});
test('two-or-more rate preserves exact paise for odd quantities and display', () => {
  assert.equal(calculateOrder([{productId:'rank',quantity:3}]).amountInPaise,209850);
  assert.equal(calculateOrder([{productId:'rank',quantity:4}]).amountInPaise,279800);
  assert.equal(formatINR(699.5),'₹699.50');
  assert.equal(formatINR(1399),'₹1,399');
});
test('public single remains INR999 before EON20 and INR799 after; test coupon disabled', () => {
  const order=calculateOrder([{productId:'rank',quantity:1}]);
  assert.equal(order.total,999);
  assert.equal(order.total-calculateCouponDiscount({code:'EON20',subtotal:order.total,hasBundleLine:false}).discount,799);
  assert.equal(calculateCouponDiscount({code:'ONLYADMIN',subtotal:999}).valid,false);
  assert.equal(calculateCouponDiscount({code:'699',subtotal:999}).valid,false);
});
