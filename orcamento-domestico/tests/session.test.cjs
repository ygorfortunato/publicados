const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const elements = {};
function element(selector) {
  return elements[selector] ??= {hidden: false, value: 'all', textContent: '', innerHTML: '', inert: false, open: false, reset() {}, showModal() { this.open = true; }, close() { this.open = false; if (this.onclose) this.onclose(); }, addEventListener(type, handler) { if (type === 'close') this.onclose = handler; }};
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
  element('#txDialog').close();
  vm.runInContext("state.accounts=[{id:'a',name:'Banco',initial:10000},{id:'b',name:'Carteira',initial:1000}];state.transactions=[{id:'t',type:'expense',description:'Mercado',amount:2000,date:'2026-11-01',account:'a',destination:null,category:'Alimentação',status:'done'}];save=()=>render();render()", context);
  element('#transactions').onclick({target:{dataset:{edit:'t'}}});
  assert.equal(element('#txTitle').textContent, 'Editar lançamento');
  assert.equal(element('#txForm [name=description]').value, 'Mercado');
  assert.equal(element('#txForm [name=amount]').value, '20.00');
  context.FormData = class { get(name) { return {type:'transfer',amount:'15.50',description:'Envio',date:'2026-11-02',account:'a',destination:'b',category:'',status:'done'}[name]; } };
  element('#txForm').onsubmit({preventDefault(){},target:{reset(){}}});
  assert.equal(vm.runInContext('state.transactions.length', context), 1, 'Editar não deve criar lançamento duplicado');
  assert.equal(vm.runInContext('state.transactions[0].id', context), 't');
  assert.equal(vm.runInContext('balance(state.accounts[0])', context), 8450);
  assert.equal(vm.runInContext('balance(state.accounts[1])', context), 2550);
  vm.runInContext("state.accounts=[{id:'a',name:'Banco',initial:10000}];state.transactions=[{id:'1',type:'income',description:'Entrada anterior',amount:5000,date:'2024-01-20',account:'a',status:'done'},{id:'2',type:'expense',description:'Fevereiro',amount:2000,date:'2024-02-10',account:'a',status:'pending'},{id:'3',type:'expense',description:'Março',amount:3000,date:'2024-03-01',account:'a',status:'done'}];selectedMonth='2024-02';render()", context);
  assert.equal(element('#endMonth').textContent, '29/02/2024', 'Ano bissexto deve usar o fim correto');
  assert.match(element('#projected').textContent, /130,00/, 'Projeção deve excluir movimentos posteriores');
  assert.match(element('#transactions').innerHTML, /Fevereiro/);
  assert.doesNotMatch(element('#transactions').innerHTML, /Março|Entrada anterior/);
  vm.runInContext("selectedMonth='2024-01';shiftMonth(-1)",context);
  assert.equal(vm.runInContext('selectedMonth',context), '2023-12', 'Navegação deve atravessar anos');
  await vm.runInContext('openSession(null)', context);
  assert.equal(element('#authScreen').hidden, false, 'Login deve reaparecer após sair');
  console.log('Visibilidade do login e da sessão verificada.');
})().catch(error => { console.error(error); process.exitCode = 1; });
