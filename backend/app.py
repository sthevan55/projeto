from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
import uuid
import pandas as pd
import datetime
import json
import os
from io import BytesIO

app = Flask(__name__)
CORS(app)

# --- ARQUIVO DE BANCO DE DADOS ---
DB_FILE = 'database.json'

# --- FUNÇÕES PARA CARREGAR/SALVAR DADOS ---
def load_db():
    if os.path.exists(DB_FILE):
        with open(DB_FILE, 'r') as f:
            return json.load(f)
    return {'estoque': [], 'financas': []}

def save_db(data):
    with open(DB_FILE, 'w') as f:
        json.dump(data, f, indent=4)

# --- CARREGA DADOS AO INICIAR ---
db = load_db()
estoque = db['estoque']
financas = db['financas']

# --- HELPER: CALCULAR SALDO ---
def calcular_financeiro():
    entradas = sum(t['valor'] for t in financas if t['tipo'] == 'entrada' and t.get('status') == 'pago')
    saidas = sum(t['valor'] for t in financas if t['tipo'] == 'saida' and t.get('status') == 'pago')
    return entradas, saidas, entradas - saidas

# --- LOGIN ---
usuarios = {
    "admin": {"senha": "123", "nome": "CEO Sthevan", "cargo": "admin"},
    "fin": {"senha": "123", "nome": "Maria Financeiro", "cargo": "financeiro"},
    "log": {"senha": "123", "nome": "João Estoque", "cargo": "estoque"}
}

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    user = data.get('user')
    if user in usuarios and usuarios[user]['senha'] == data.get('password'):
        return jsonify({'auth': True, 'user': usuarios[user]}), 200
    return jsonify({'auth': False, 'msg': 'Login inválido'}), 401

# --- ROTAS FINANCEIRO ---
@app.route('/api/financas', methods=['GET'])
def get_financas():
    _, _, saldo = calcular_financeiro()
    return jsonify({'saldo': saldo, 'transacoes': financas})

@app.route('/api/financas', methods=['POST'])
def add_financa():
    data = request.json
    hoje = datetime.date.today().strftime("%d/%m/%Y")
    nova_transacao = {
        'id': str(uuid.uuid4()),
        'data': hoje,
        'vencimento': data.get('vencimento', hoje),
        'descricao': data.get('descricao'),
        'tipo': data.get('tipo'),
        'valor': float(data.get('valor')),
        'status': data.get('status', 'pago')
    }
    financas.append(nova_transacao)
    save_db({'estoque': estoque, 'financas': financas}) # Salva no arquivo
    return jsonify(nova_transacao), 201

@app.route('/api/financas/<id>', methods=['PUT'])
def update_financa(id):
    data = request.json
    for t in financas:
        if t['id'] == id:
            t['descricao'] = data.get('descricao', t['descricao'])
            t['tipo'] = data.get('tipo', t['tipo'])
            t['valor'] = float(data.get('valor', t['valor']))
            t['vencimento'] = data.get('vencimento', t.get('vencimento'))
            t['status'] = data.get('status', t.get('status'))
            save_db({'estoque': estoque, 'financas': financas}) # Salva
            return jsonify(t)
    return jsonify({'erro': '404'}), 404

@app.route('/api/financas/<id>', methods=['DELETE'])
def delete_financa(id):
    global financas
    financas = [t for t in financas if t['id'] != id]
    save_db({'estoque': estoque, 'financas': financas}) # Salva
    return jsonify({'msg': 'Ok'}), 200

# --- ROTAS ESTOQUE ---
@app.route('/api/produtos', methods=['GET'])
def get_produtos():
    return jsonify({'lista': estoque, 'kpis': {'total_itens': sum(i['qtd'] for i in estoque), 'valor_estoque': sum(i['qtd']*i['preco'] for i in estoque)}})

@app.route('/api/produtos', methods=['POST'])
def add_produto():
    data = request.json
    novo = {'id': str(uuid.uuid4()), 'nome': data['nome'], 'categoria': data['categoria'], 'qtd': int(data['qtd']), 'preco': float(data['preco'])}
    estoque.append(novo)
    save_db({'estoque': estoque, 'financas': financas}) # Salva
    return jsonify(novo), 201

@app.route('/api/produtos/<id>', methods=['PUT'])
def update_produto(id):
    d = request.json
    for i in estoque:
        if i['id'] == id:
            i.update({'nome': d.get('nome', i['nome']), 'categoria': d.get('categoria', i['categoria']), 'qtd': int(d.get('qtd', i['qtd'])), 'preco': float(d.get('preco', i['preco']))})
            save_db({'estoque': estoque, 'financas': financas}) # Salva
            return jsonify(i)
    return jsonify({'erro':'404'}), 404

@app.route('/api/produtos/<id>', methods=['DELETE'])
def delete_prod(id):
    global estoque
    estoque = [i for i in estoque if i['id'] != id]
    save_db({'estoque': estoque, 'financas': financas}) # Salva
    return jsonify({'msg':'Ok'}), 200

@app.route('/api/produtos/reordenar', methods=['POST'])
def reordenar():
    global estoque
    ids = request.json
    mapa = {i['id']: i for i in estoque}
    estoque = [mapa[id] for id in ids if id in mapa] + [i for i in estoque if i['id'] not in ids]
    save_db({'estoque': estoque, 'financas': financas}) # Salva
    return jsonify({'msg':'Ok'}), 200

# --- DASHBOARD & UPLOAD/EXPORT (SEM MUDANÇAS NA LÓGICA, SÓ SALVA NO UPLOAD) ---
@app.route('/api/dashboard', methods=['GET'])
def get_dashboard():
    entradas, saidas, _ = calcular_financeiro()
    return jsonify([{'name': 'Entradas', 'value': entradas}, {'name': 'Saídas', 'value': saidas}])

@app.route('/api/upload/estoque', methods=['POST'])
def upload_est():
    f = request.files['file']
    df = pd.read_excel(f)
    df.columns = [str(c).lower().strip() for c in df.columns]
    for _, r in df.iterrows():
        estoque.append({'id': str(uuid.uuid4()), 'nome': str(r['nome']), 'categoria': str(r['categoria']), 'qtd': int(r['quantidade']), 'preco': float(r['preco'])})
    save_db({'estoque': estoque, 'financas': financas}) # Salva após importar
    return jsonify({'msg':'Ok'}), 200

@app.route('/api/upload/financas', methods=['POST'])
def upload_fin():
    f = request.files['file']
    df = pd.read_excel(f)
    df.columns = [str(c).lower().strip() for c in df.columns]
    for _, r in df.iterrows():
        venc = r['vencimento'] if 'vencimento' in df.columns else datetime.date.today().strftime("%d/%m/%Y")
        if isinstance(venc, pd.Timestamp): venc = venc.strftime("%d/%m/%Y")
        stat = str(r['status']).lower() if 'status' in df.columns else 'pago'
        financas.append({
            'id': str(uuid.uuid4()), 
            'data': datetime.date.today().strftime("%d/%m/%Y"), 
            'vencimento': str(venc),
            'descricao': str(r['descricao']), 
            'tipo': 'entrada' if 'ent' in str(r['tipo']).lower() else 'saida', 
            'valor': float(r['valor']),
            'status': stat
        })
    save_db({'estoque': estoque, 'financas': financas}) # Salva após importar
    return jsonify({'msg':'Ok'}), 200

@app.route('/api/exportar/financas', methods=['GET'])
def exp_fin():
    df = pd.DataFrame(financas) if financas else pd.DataFrame(columns=['A'])
    out = BytesIO()
    with pd.ExcelWriter(out, engine='openpyxl') as w: df.to_excel(w, index=False)
    out.seek(0)
    return send_file(out, mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', as_attachment=True, download_name='Financas.xlsx')

@app.route('/api/exportar/estoque', methods=['GET'])
def exp_est():
    df = pd.DataFrame(estoque) if estoque else pd.DataFrame(columns=['A'])
    out = BytesIO()
    with pd.ExcelWriter(out, engine='openpyxl') as w: df.to_excel(w, index=False)
    out.seek(0)
    return send_file(out, mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', as_attachment=True, download_name='Estoque.xlsx')

if __name__ == '__main__':
    app.run(debug=True, port=5000)