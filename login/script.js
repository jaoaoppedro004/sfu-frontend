/* ---------- Helpers e dados simulados ---------- */

// Inicializa storage com alguns dados exemplo (rodar só se não existir)
function seedData() {
  if (!localStorage.getItem('faturas')) {
    const f = [
      { id:1, mes:'01/2025', valor:750, status:'Pendente' },
      { id:2, mes:'02/2025', valor:750, status:'Pendente' },
      { id:3, mes:'03/2025', valor:750, status:'Pago' }
    ];
    localStorage.setItem('faturas', JSON.stringify(f));
  }
  if (!localStorage.getItem('pagamentos')) {
    localStorage.setItem('pagamentos', JSON.stringify([]));
  }
  if (!localStorage.getItem('bolsas')) {
    const b = [
      { id:1, tipo:'Merito', percentual:50, periodo:'2025-1', status:'Ativa' },
      { id:2, tipo:'Social', percentual:30, periodo:'2025-1', status:'Em análise' }
    ];
    localStorage.setItem('bolsas', JSON.stringify(b));
  }
}
seedData();

/* ---------- Auth / usuários (login/cadastro) ---------- */
function cadastrar() {
  const email = document.getElementById('emailCadastro').value;
  const senha = document.getElementById('senhaCadastro').value;
  if(!email || !senha){ alert('Preencha email e senha'); return; }
  const usuarios = JSON.parse(localStorage.getItem('usuarios')||'[]');
  usuarios.push({ email, senha });
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  alert('Cadastro realizado!');
  location.href = 'login.html';
}

function fazerLogin() {
  const email = document.getElementById('emailLogin').value;
  const senha = document.getElementById('senhaLogin').value;
  const usuarios = JSON.parse(localStorage.getItem('usuarios')||'[]');
  const ok = usuarios.find(u=>u.email===email && u.senha===senha);
  if(ok){ localStorage.setItem('sfu_user', email); location.href='dashboard.html'; }
  else { alert('Login inválido'); }
}

/* ---------- Usuários listagem ---------- */
function carregarUsuariosTable() {
  const tabela = document.getElementById('tabelaUsuarios');
  if(!tabela) return;
  const usuarios = JSON.parse(localStorage.getItem('usuarios')||'[]');
  usuarios.forEach(u=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${u.email}</td>`;
    tabela.appendChild(tr);
  });
}

/* ---------- Dashboard ---------- */
function carregarDashboard() {
  const faturas = JSON.parse(localStorage.getItem('faturas')||'[]');
  const pagamentos = JSON.parse(localStorage.getItem('pagamentos')||'[]');
  const bolsas = JSON.parse(localStorage.getItem('bolsas')||'[]');

  const totalFaturas = faturas.length;
  const pendentes = faturas.filter(f=>f.status!=='Pago').length;
  const totalPago = pagamentos.reduce((s,p)=>s+(p.valor||0),0);

  const saldoCard = document.getElementById('card-saldo');
  const faturasCard = document.getElementById('card-faturas');
  const bolsasCard = document.getElementById('card-bolsas');
  if(saldoCard) saldoCard.innerText = `Total pago: R$ ${totalPago.toFixed(2)}`;
  if(faturasCard) faturasCard.innerText = `Faturas: ${totalFaturas} • Pendentes: ${pendentes}`;
  if(bolsasCard) bolsasCard.innerText = `Bolsas ativas: ${bolsas.length}`;
}

/* ---------- Faturas ---------- */
function carregarFaturas() {
  const lista = document.getElementById('listaFaturas');
  if(!lista) return;
  lista.innerHTML = '';
  const faturas = JSON.parse(localStorage.getItem('faturas')||'[]');
  faturas.forEach(f=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<strong>${f.mes}</strong><div>Valor: R$ ${f.valor.toFixed(2)}</div><div>Status: ${f.status}</div>
      <div style="margin-top:8px;">
        ${f.status!=='Pago' ? `<button onclick="pagarFatura(${f.id})">Pagar</button>` : `<button class="btn-ghost" disabled>Pago</button>`}
      </div>`;
    lista.appendChild(div);
  });
}

function pagarFatura(id) {
  const faturas = JSON.parse(localStorage.getItem('faturas')||'[]');
  const pagos = JSON.parse(localStorage.getItem('pagamentos')||'[]');
  const f = faturas.find(x=>x.id===id);
  if(!f) { alert('Fatura não encontrada'); return; }
  // Simula pagamento
  f.status = 'Pago';
  pagos.push({ idFatura:id, valor:f.valor, metodo:'PIX', data:new Date().toLocaleString() });
  localStorage.setItem('faturas', JSON.stringify(faturas));
  localStorage.setItem('pagamentos', JSON.stringify(pagos));
  alert('Pagamento simulado (PIX) realizado.');
  carregarFaturas();
}

/* ---------- Pagamentos (listagem) ---------- */
function carregarPagamentos() {
  const lista = document.getElementById('listaPagamentos');
  if(!lista) return;
  lista.innerHTML = '';
  const pagos = JSON.parse(localStorage.getItem('pagamentos')||'[]');
  if(pagos.length===0) {
    lista.innerHTML = '<div class="card">Nenhum pagamento ainda.</div>';
    return;
  }
  pagos.forEach(p=>{
    const d = document.createElement('div');
    d.className = 'card';
    d.innerHTML = `<div><strong>R$ ${p.valor.toFixed(2)}</strong> — ${p.metodo}</div><div>${p.data}</div>`;
    lista.appendChild(d);
  });
}

/* Gerar boleto (simulado) */
function gerarBoletoExemplo() {
  alert('Boleto gerado (simulado). Você pode salvar o PDF no back-end real.');
  // Simular salvar comprovante
  const pagos = JSON.parse(localStorage.getItem('pagamentos')||'[]');
  pagos.push({ idFatura:999, valor:0, metodo:'Boleto', data:new Date().toLocaleString() });
  localStorage.setItem('pagamentos', JSON.stringify(pagos));
}

/* ---------- Comprovantes (mostrar pagamentos) ---------- */
function carregarComprovantes() {
  carregarPagamentos(); // reutilizamos a mesma lista básica
}

/* ---------- Bolsas ---------- */
function carregarBolsas() {
  const lista = document.getElementById('listaBolsas');
  if(!lista) return;
  lista.innerHTML = '';
  const bolsas = JSON.parse(localStorage.getItem('bolsas')||'[]');
  bolsas.forEach(b=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<strong>${b.tipo}</strong><div>${b.percentual}% — ${b.periodo} — ${b.status}</div>`;
    lista.appendChild(div);
  });
}

/* ---------- Relatórios simples (simulação) ---------- */
function carregarRelatorios() {
  const lista = document.getElementById('listaRelatorios');
  if(!lista) return;
  lista.innerHTML = '';
  const reports = ['Relatório de pagamentos (mensal)','Relatório de inadimplência','Relatório de bolsas'];
  reports.forEach(r=>{
    const li = document.createElement('li');
    li.className = 'list';
    li.innerHTML = `<div class="card">${r} <div style="margin-top:8px;"><button onclick="alert('Baixando ${r} (simulado)')">Baixar</button></div></div>`;
    lista.appendChild(li);
  });
}

/* ---------- Integrações (simples) ---------- */
function carregarIntegracoes() {
  const lista = document.getElementById('listaIntegracoes');
  if(!lista) return;
  lista.innerHTML = `
    <div class="card">SIS: Conexão simulada</div>
    <div class="card">ERP: Conexão simulada</div>
    <div class="card">BI: Exportar dados (simulado)</div>`;
}

/* ---------- Admin (simples) ---------- */
function carregarAdmin() {
  const el = document.getElementById('adminUsuarios');
  if(!el) return;
  const usuarios = JSON.parse(localStorage.getItem('usuarios')||'[]');
  el.innerHTML = '';
  usuarios.forEach((u,i)=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<div>${u.email}</div><div style="margin-top:8px;"><button onclick="removerUsuario(${i})" class="btn-ghost">Remover</button></div>`;
    el.appendChild(div);
  });
}
function removerUsuario(index) {
  const usuarios = JSON.parse(localStorage.getItem('usuarios')||'[]');
  if(!usuarios[index]) return;
  if(!confirm('Remover usuário?')) return;
  usuarios.splice(index,1);
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  carregarAdmin();
  alert('Removido.');
}

/* ---------- Auto-exec: chama funções certas conforme a página ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  const path = location.pathname;
  if(path.includes('usuarios.html')) carregarUsuariosTable();
  if(path.includes('dashboard.html')) carregarDashboard();
  if(path.includes('faturas.html')) carregarFaturas();
  if(path.includes('pagamentos.html')) carregarPagamentos();
  if(path.includes('comprovantes.html')) carregarComprovantes();
  if(path.includes('bolsas.html')) carregarBolsas();
  if(path.includes('relatorios.html')) carregarRelatorios();
  if(path.includes('integracao.html')) carregarIntegracoes();
  if(path.includes('admin.html')) carregarAdmin();
});
