if (typeof globalThis.ngServerMode === 'undefined') globalThis.ngServerMode = typeof window === 'undefined';
var t={basePath:"explore",intents:[{id:"home",path:"/",element:"mfe-home"},{id:"products",path:"/products",element:"mfe-category"},{id:"products.category",path:"/products/{category}",element:"mfe-category"},{id:"stores",path:"/stores",element:"mfe-stores"}]};export{t as navContribution};
