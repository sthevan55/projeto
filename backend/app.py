from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import uuid
import pandas as pd
import datetime
import json
import os
from io import BytesIO

app = Flask(__name__)
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL')
if app.config['SQLALCHEMY_DATABASE_URI'] and app.config['SQLALCHEMY_DATABASE_URI'].startswith('postgres://'):
    app.config['SQLALCHEMY_DATABASE_URI'] = app.config['SQLALCHEMY_DATABASE_URI'].replace('postgres://', 'postgresql://', 1)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

class Financa(db.Model):
    id = db.Column(db.String(36), primary_key=True)
    data = db.Column(db.String(20))
    vencimento = db.Column(db.String(20))
    descricao = db.Column(db.String(255))
    tipo = db.Column(db.String(20))
    valor = db.Column(db.Float)
    status = db.Column(db.String(20))

class Produto(db.Model):
    id = db.Column(db.String(36), primary_key=True)
    nome = db.Column(db.String(255))
    categoria = db.Column(db.String(100))
    qtd = db.Column(db.Integer)
    preco = db.Column(db.Float)
    ordem = db.Column(db.Integer, default=0)

with app.app_context():
    db.create_all()

def to_dict_financa(f):
    return {
        'id': f.id,
        'data': f.data,
        'vencimento': f.vencimento,
        'descricao': f.descricao,
        'tipo': f.tipo,
        'valor': f.valor,
        'status': f.status
    }

def to_dict_produto(p):
    return {
        'id': p.id,
        'nome': p.nome,
        'categoria': p.categoria,
        'qtd': p.qtd,
        'preco': p.preco
    }

def calcular_financeiro():
    entradas = db.session.query(db.func.sum(Financa.valor)).filter(Financa.tipo == 'entrada', Financa.status == 'pago').scalar() or 0
    saidas = db.session.query(db.func.sum(Financa.valor)).filter(Financa.tipo == 'saida', Financa.status == 'pago').scalar() or 0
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

@app.route('/api/financas', methods=['GET'])
def get_financas():
    _, _, saldo = calcular_financeiro()
    fs = Financa.query.all()
    return jsonify({'saldo': saldo, 'transacoes': [to_dict_financa(f) for f in fs]})

@app.route('/api/financas', methods=['POST'])
def add_financa():
    data = request.json
    hoje = datetime.date.today().strftime("%d/%m/%Y")
    f = Financa(
        id=str(uuid.uuid4()),
        data=hoje,
        vencimento=data.get('vencimento', hoje),
        descricao=data.get('descricao'),
        tipo=data.get('tipo'),
        valor=float(data.get('valor')),
        status=data.get('status', 'pago')
    )
    db.session.add(f)
    db.session.commit()
    return jsonify(to_dict_financa(f)), 201

@app.route('/api/financas/<id>', methods=['PUT'])
def update_financa(id):
    data = request.json
    f = Financa.query.get(id)
    if not f:
        return jsonify({'erro': '404'}), 404
    f.descricao = data.get('descricao', f.descricao)
    f.tipo = data.get('tipo', f.tipo)
    f.valor = float(data.get('valor', f.valor))
    f.vencimento = data.get('vencimento', f.vencimento)
    f.status = data.get('status', f.status)
    db.session.commit()
    return jsonify(to_dict_financa(f))

@app.route('/api/financas/<id>', methods=['DELETE'])
def delete_financa(id):
    f = Financa.query.get(id)
    if not f:
        return jsonify({'erro': '404'}), 404
    db.session.delete(f)
    db.session.commit()
    return jsonify({'msg': 'Ok'}), 200

@app.route('/api/produtos', methods=['GET'])
def get_produtos():
    ps = Produto.query.order_by(Produto.ordem.asc()).all()
    total_itens = sum((p.qtd or 0) for p in ps)
    valor_estoque = sum((p.qtd or 0) * (p.preco or 0) for p in ps)
    return jsonify({'lista': [to_dict_produto(p) for p in ps], 'kpis': {'total_itens': total_itens, 'valor_estoque': valor_estoque}})

@app.route('/api/produtos', methods=['POST'])
def add_produto():
    data = request.json
    max_ordem = db.session.query(db.func.max(Produto.ordem)).scalar() or 0
    p = Produto(
        id=str(uuid.uuid4()),
        nome=data['nome'],
        categoria=data['categoria'],
        qtd=int(data['qtd']),
        preco=float(data['preco']),
        ordem=int(max_ordem) + 1
    )
    db.session.add(p)
    db.session.commit()
    return jsonify(to_dict_produto(p)), 201

@app.route('/api/produtos/<id>', methods=['PUT'])
def update_produto(id):
    d = request.json
    p = Produto.query.get(id)
    if not p:
        return jsonify({'erro':'404'}), 404
    p.nome = d.get('nome', p.nome)
    p.categoria = d.get('categoria', p.categoria)
    p.qtd = int(d.get('qtd', p.qtd or 0))
    p.preco = float(d.get('preco', p.preco or 0))
    db.session.commit()
    return jsonify(to_dict_produto(p))

@app.route('/api/produtos/<id>', methods=['DELETE'])
def delete_prod(id):
    p = Produto.query.get(id)
    if not p:
        return jsonify({'erro':'404'}), 404
    db.session.delete(p)
    db.session.commit()
    return jsonify({'msg':'Ok'}), 200

@app.route('/api/produtos/reordenar', methods=['POST'])
def reordenar():
    ids = request.json
    for ordem, pid in enumerate(ids):
        p = Produto.query.get(pid)
        if p:
            p.ordem = ordem
    db.session.commit()
    return jsonify({'msg':'Ok'}), 200

@app.route('/api/dashboard', methods=['GET'])
def get_dashboard():
    entradas, saidas, _ = calcular_financeiro()
    return jsonify([{'name': 'Entradas', 'value': entradas}, {'name': 'Saídas', 'value': saidas}])

@app.route('/api/upload/estoque', methods=['POST'])
def upload_est():
    f = request.files['file']
    df = pd.read_excel(f)
    df.columns = [str(c).lower().strip() for c in df.columns]
    max_ordem = db.session.query(db.func.max(Produto.ordem)).scalar() or 0
    for _, r in df.iterrows():
        max_ordem = int(max_ordem) + 1
        p = Produto(
            id=str(uuid.uuid4()),
            nome=str(r['nome']),
            categoria=str(r['categoria']),
            qtd=int(r['quantidade']),
            preco=float(r['preco']),
            ordem=max_ordem
        )
        db.session.add(p)
    db.session.commit()
    return jsonify({'msg':'Ok'}), 200

@app.route('/api/upload/financas', methods=['POST'])
def upload_fin():
    f = request.files['file']
    df = pd.read_excel(f)
    df.columns = [str(c).lower().strip() for c in df.columns]
    for _, r in df.iterrows():
        venc = r['vencimento'] if 'vencimento' in df.columns else datetime.date.today().strftime("%d/%m/%Y")
        if isinstance(venc, pd.Timestamp):
            venc = venc.strftime("%d/%m/%Y")
        stat = str(r['status']).lower() if 'status' in df.columns else 'pago'
        fobj = Financa(
            id=str(uuid.uuid4()),
            data=datetime.date.today().strftime("%d/%m/%Y"),
            vencimento=str(venc),
            descricao=str(r['descricao']),
            tipo='entrada' if 'ent' in str(r['tipo']).lower() else 'saida',
            valor=float(r['valor']),
            status=stat
        )
        db.session.add(fobj)
    db.session.commit()
    return jsonify({'msg':'Ok'}), 200

@app.route('/api/exportar/financas', methods=['GET'])
def exp_fin():
    fs = Financa.query.all()
    rows = [to_dict_financa(f) for f in fs]
    df = pd.DataFrame(rows) if rows else pd.DataFrame(columns=['A'])
    out = BytesIO()
    with pd.ExcelWriter(out, engine='openpyxl') as w:
        df.to_excel(w, index=False)
    out.seek(0)
    return send_file(out, mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', as_attachment=True, download_name='Financas.xlsx')

@app.route('/api/exportar/estoque', methods=['GET'])
def exp_est():
    ps = Produto.query.all()
    rows = [to_dict_produto(p) for p in ps]
    df = pd.DataFrame(rows) if rows else pd.DataFrame(columns=['A'])
    out = BytesIO()
    with pd.ExcelWriter(out, engine='openpyxl') as w:
        df.to_excel(w, index=False)
    out.seek(0)
    return send_file(out, mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', as_attachment=True, download_name='Estoque.xlsx')

if __name__ == '__main__':
    app.run(debug=True, port=5000)
