const enParts = new Intl.DateTimeFormat('en-US-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric' });
const faMonth = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', year: 'numeric' });
export const parts = d => Object.fromEntries(enParts.formatToParts(d).filter(p => ['year','month','day'].includes(p.type)).map(p => [p.type, Number(p.value)]));
export const monthLabel = d => faMonth.format(d);
export const jalaliDateLabel = d => new Intl.DateTimeFormat('fa-IR-u-ca-persian', {year:'numeric', month:'2-digit', day:'2-digit'}).format(d);
export const startOfJalaliMonth = d => { const p=parts(d), x=new Date(d); x.setHours(0,0,0,0); x.setDate(x.getDate()-p.day+1); return x; };
export const shiftJalaliMonth = (date, offset) => {
 let result = startOfJalaliMonth(date);
 for(let i=0;i<Math.abs(offset);i++) {
   const x=new Date(result);
   x.setDate(x.getDate()+(offset>0?32:-1));
   result=startOfJalaliMonth(x);
 }
 return result;
};
export const jalaliVisibleRange = d => ({start:startOfJalaliMonth(d),end:shiftJalaliMonth(d,1)});
export const parseJalaliDate = value => {
 const match=String(value).replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);
 if(!match) return null;
 const [, y,m,day]=match.map(Number);
 if(m<1||m>12||day<1||day>31) return null;
 const start=new Date(y+621,2,18);
 for(let i=0;i<380;i++) {const p=parts(start);if(p.year===y&&p.month===m&&p.day===day)return new Date(start);start.setDate(start.getDate()+1)}
 return null;
};
