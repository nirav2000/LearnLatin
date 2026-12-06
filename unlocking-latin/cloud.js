// Same public Firebase web configuration as LearnLatin; no private credentials.
const CONFIG={apiKey:'AIzaSyDrreK9rhsoOpIYNr4QeNZ7CsXgQiMPW0E',authDomain:'kk-syllabus.firebaseapp.com',projectId:'kk-syllabus',storageBucket:'kk-syllabus.firebasestorage.app',messagingSenderId:'821660665663',appId:'1:821660665663:web:c708860329bb97dc24758a'};
const OWNER='2AJSfYdtg5URWHv7HCzpNMmKIlg2';
let sdk=null;
export async function initCloud(onUser){
 const [A,U,F]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js'),import('https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js')]);
 const app=A.getApps()[0]||A.initializeApp(CONFIG),auth=U.getAuth(app),db=F.getFirestore(app);
 sdk={U,F,auth,db};await U.setPersistence(auth,U.browserLocalPersistence);await auth.authStateReady();
 U.onAuthStateChanged(auth,u=>onUser(u?.uid===OWNER?u.uid:null,u&&u.uid!==OWNER?'Different Firebase account. Adult records are locked.':''));
}
export async function signIn(email,password){if(!sdk)throw Error('Cloud not ready');const r=await sdk.U.signInWithEmailAndPassword(sdk.auth,email,password);if(r.user.uid!==OWNER){await sdk.U.signOut(sdk.auth);throw Error('Use the configured parent account.')}return r.user.uid}
export async function signOut(){if(sdk)await sdk.U.signOut(sdk.auth)}
const canonical=x=>Array.isArray(x)?'['+x.map(canonical).join(',')+']':x&&typeof x==='object'?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}':JSON.stringify(x);
export async function sync(uid,local){
 if(!sdk||uid!==OWNER||sdk.auth.currentUser?.uid!==uid)throw Error('Sign in to the parent account');
 const {F,db,auth}=sdk, col=F.collection(db,'families',uid,'learners','adult-latin','progress'),prefix='unlocking-latin-v1-';
 const check=()=>{if(auth.currentUser?.uid!==uid)throw Error('Account changed during sync')};
 const remote=await F.getDocsFromServer(F.query(col,F.where(F.documentId(),'>=',prefix),F.where(F.documentId(),'<',prefix+'\uf8ff')));
 check();const merged=new Map(local.map(e=>[e.id,e])),remoteIds=new Set();
 remote.forEach(d=>{const x=d.data(),e=x.event;if(x.app!=='unlocking-latin'||x.ownerUid!==uid||x.learnerId!=='adult-latin'||!e||d.id!==prefix+e.id)throw Error('Unexpected cloud record; no merge performed');if(merged.has(e.id)&&canonical(merged.get(e.id))!==canonical(e))throw Error('Conflicting event; both copies preserved');merged.set(e.id,e);remoteIds.add(e.id)});
 for(const e of local){if(remoteIds.has(e.id))continue;check();await F.runTransaction(db,async tx=>{const ref=F.doc(col,prefix+e.id),s=await tx.get(ref);if(s.exists()){if(canonical(s.data()?.event)!==canonical(e))throw Error('Conflicting event; no overwrite')}else tx.set(ref,{app:'unlocking-latin',schema:1,ownerUid:uid,learnerId:'adult-latin',event:e})})}
 check();return [...merged.values()];
}