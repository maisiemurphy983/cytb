export const config={runtime:"edge"};

// string pool + decoder
const _0xS=[
"","/","replace","indexOf","slice","headers","set","has","startsWith",
"x-vercel-","x-real-ip","x-forwarded-for","GET","HEAD","method",
"body","duplex","half","redirect","manual"
];

const _0xD=i=>_0xS[i];

// base target (env)
const _0xB=(process.env.BACKEND_URL||"")[_0xD(2)](/\/$/,_0xD(0));

// blocked headers
const _0xH=new Set([
"host","connection","keep-alive","proxy-authenticate","proxy-authorization",
"te","trailer","transfer-encoding","upgrade","forwarded",
"x-forwarded-host","x-forwarded-proto","x-forwarded-port"
]);

export default async function _0xF(_0xR){

if(!_0xB)return new Response("e1",{status:500});

try{

// build target url
const _0xP=_0xR.url[_0xD(3)]("/",8);
const _0xU=_0xP===-1?_0xB+_0xD(1):_0xB+_0xR.url[_0xD(4)](_0xP);

// headers
const _0xO=new Headers();
let _0xI=null;

for(const[_0xK,_0xV]of _0xR[_0xD(5)]){

if(_0xH[_0xD(7)](_0xK))continue;
if(_0xK[_0xD(8)](_0xD(9)))continue;

if(_0xK===_0xD(10)){_0xI=_0xV;continue;}
if(_0xK===_0xD(11)){if(!_0xI)_0xI=_0xV;continue;}

_0xO[_0xD(6)](_0xK,_0xV);
}

if(_0xI)_0xO[_0xD(6)](_0xD(11),_0xI);

// method/body
const _0xM=_0xR[_0xD(14)];
const _0xA=_0xM!==_0xD(12)&&_0xM!==_0xD(13);

// request forward
return await fetch(_0xU,{
method:_0xM,
headers:_0xO,
body:_0xA?_0xR[_0xD(15)]:undefined,
duplex:_0xD(17),
redirect:_0xD(19)
});

}catch(_0xE){
return new Response("e2",{status:502});
}
}