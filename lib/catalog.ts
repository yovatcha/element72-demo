import type { Product, ProductQuery } from './commerce/types';
export const ACTIVITIES = [
  { slug: 'camping', name: 'Camping', text: 'Slow mornings. A little further out.', image: '/products/banner-website/September%20Promotion-11.jpg' },
  { slug: 'hiking-trail', name: 'Hiking & Trail', text: 'Take the longer way home.', image: '/products/banner-website/Keen%20Website%201921X641.jpg' },
  { slug: 'travel-city', name: 'Travel & City', text: 'Everyday essentials, wherever you land.', image: '/products/element72/prod3/25_l_duck_camo_2_.jpg' },
  { slug: 'water-beach', name: 'Water & Beach', text: 'Made for days by the water.', image: '/products/banner-website/September%20Promotion-10.jpg' },
  { slug: 'cycling-commute', name: 'Cycling & Commute', text: 'Pack light. Keep moving.', image: '/products/element72/prod3/25_l_duck_camo_3_.jpg' },
];
export const COLLECTIONS = [
  {slug:'new', name:'New & Trending', query:{collection:'new'}},
  {slug:'men', name:'Men', query:{audience:'Men'}},
  {slug:'women', name:'Women', query:{audience:'Women'}},
  {slug:'kids', name:'Kids', query:{audience:'Kids'}},
  {slug:'camp', name:'Camp & Outdoor', query:{cat:'Outdoor Gear'}},
  {slug:'drinkware', name:'Drinkware & Coolers', query:{cat:'Drinkware'}},
  {slug:'activities', name:'Shop by Activity', href:'/activities'},
  {slug:'brands', name:'Brands', href:'/brands'},
  {slug:'sale', name:'Sale', query:{cat:'Sale'}},
];
export const brandSlug = (brand:string) => brand.toLowerCase().replace(/[^a-z0-9]+/g,'-');
export function shopUrl(query: Record<string,string | undefined>) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key,value])=>{if(value) params.set(key,value);});
  return '/shop'+(params.size?'?'+params.toString():'');
}
export function matchesProduct(p:Product, query:ProductQuery = {}) {
  const term = query.q?.trim().toLowerCase();
  return (!query.cat || query.cat==='All' || (query.cat==='Sale'?!!p.oldPrice:p.cat===query.cat))
    && (!query.brands?.length || query.brands.includes(p.brand))
    && (!term || `${p.name} ${p.brand} ${p.cat}`.toLowerCase().includes(term))
    && (!query.audience || p.audiences?.includes(query.audience))
    && (!query.activity || p.activities?.includes(query.activity))
    && (!query.subcategory || p.subcategory===query.subcategory)
    && (!query.collection || p.collections?.includes(query.collection))
    && (!query.size || p.sizes.includes(query.size))
    && (!query.color || p.colors.includes(query.color))
    && (query.min===undefined || p.price>=query.min) && (query.max===undefined || p.price<=query.max);
}
export function navigation(products:Product[]) {
  return COLLECTIONS.map(c=>{
    const list=products.filter(p=>matchesProduct(p,c.query));
    const groups = [...new Set(list.map(p=>p.subcategory).filter(Boolean))] as string[];
    return {...c, href:c.href??shopUrl(c.query??{}), links: c.slug==='activities'?ACTIVITIES.map(a=>({label:a.name,href:`/activities/${a.slug}`})):c.slug==='brands'?[...new Set(products.map(p=>p.brand))].sort().map(b=>({label:b,href:`/brands/${brandSlug(b)}`})):groups.map(g=>({label:g,href:shopUrl({...c.query,subcategory:g})})), brands:[...new Set(list.map(p=>p.brand))].sort()};
  });
}
