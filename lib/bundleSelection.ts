import { getProductById } from './products';
export function bundleLines(first: string, second: string) {
  if (![first, second].every(id => getProductById(id)?.size.toLowerCase() === '50ml')) return [];
  return first === second ? [{ productId: first, quantity: 2 }] : [{ productId: first, quantity: 1 }, { productId: second, quantity: 1 }];
}
export function bundleStockError(selection: {productId:string;quantity:number}[], existing: {productId:string;quantity:number}[], availability: (id:string)=>{available:boolean;maxQuantity:number}) {
  for (const line of selection) {
    const stock = availability(line.productId);
    const quantity = line.quantity + existing.filter(item => item.productId === line.productId).reduce((n,item)=>n+item.quantity,0);
    if (!stock.available || quantity > Math.min(20, stock.maxQuantity)) return `${getProductById(line.productId)?.name ?? 'This scent'} is unavailable in that quantity, including bottles already in your cart. Please choose another scent or adjust your cart.`;
  }
  return '';
}
