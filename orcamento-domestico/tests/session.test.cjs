const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const elements = {};
function element(selector) {
  return elements[selector] ??= {hidden: false, value: 'all', textContent: '', innerHTML: '', inert: false};
}
const client = {
  auth: { getSession: async () => ({data: {session: null}}), onAuthStateChange() {} },
  from: () => ({select: () => ({eq: () => ({maybeSingle: async () => ({data: null, error: null})})})})
};
const context = {document: {querySelector: element, querySelectorAll: () => []}, window: {supabase: {createClient: () => client}}, crypto: {randomUUID: () => 'id'}, alert() {}, confirm() { return true; }, setTimeout, Date};
vm.createContext(context);
vm.runInContext(fs.readFileSync('orcamento-domestico/app.js', 'utf8'), context);
(async () => {
  await vm.runInContext('openSession(null)', context);
  assert.equal(element('#authScreen').hidden, false, 'Login deve aparecer sem sessão');
  assert.equal(element('#appLayout').hidden, true, 'App deve ficar oculto sem sessão');
  await vm.runInContext("openSession({user:{id:'user'}})", context);
  assert.equal(element('#authScreen').hidden, true, 'Login deve ficar oculto após carregar');
  assert.equal(element('#appLayout').hidden, false, 'App deve aparecer após carregar');
  await vm.runInContext('openSession(null)', context);
  assert.equal(element('#authScreen').hidden, false, 'Login deve reaparecer após sair');
  console.log('Visibilidade do login e da sessão verificada.');
})().catch(error => { console.error(error); process.exitCode = 1; });
