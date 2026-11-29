const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const elements = {};
function element(selector) {
  return elements[selector] ??= {hidden: false, value: 'all', textContent: '', innerHTML: '', inert: false, open: false, showModal() { this.open = true; }, close() { this.open = false; if (this.onclose) this.onclose(); }, addEventListener(type, handler) { if (type === 'close') this.onclose = handler; }};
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
  element('#newTx').onclick();
  assert.equal(element('#txDialog').open, true, 'Novo lançamento deve abrir mesmo sem conta');
  assert.equal(element('#accountDialog').open, false, 'Cadastro de conta não deve abrir sem pedido');
  assert.equal(element('#accountHint').hidden, false, 'A necessidade de conta deve estar visível');
  element('#addAccountFromTx').onclick();
  assert.equal(element('#accountDialog').open, true, 'Cadastro de conta pode ser aberto do lançamento');
  element('#accountDialog').close();
  assert.equal(element('#txDialog').open, true, 'Ao fechar o cadastro retorna ao lançamento');
  await vm.runInContext('openSession(null)', context);
  assert.equal(element('#authScreen').hidden, false, 'Login deve reaparecer após sair');
  console.log('Visibilidade do login e da sessão verificada.');
})().catch(error => { console.error(error); process.exitCode = 1; });
