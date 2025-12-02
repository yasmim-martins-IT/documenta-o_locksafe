


# Arquitetura da aplicação

---


## ----------------- Arquitetura --------------------

Este documento descreve a **arquitetura, funcionamento e requisitos técnicos** do sistema **LockSafe**, uma plataforma voltada para o **gerenciamento inteligente de ambientes, solicitações e reservas** dentro de instituições de ensino e organizações corporativas.

---

## Objetivo

O **LockSafe** tem como objetivo centralizar e automatizar o processo de **solicitação, aprovação e reserva de equipamentos**, garantindo **segurança, rastreabilidade e controle de acesso** em tempo real.

A aplicação combina tecnologias modernas de **backend com FastAPI**, **autenticação JWT**e **integração com frontend web**.  
Seu design modular permite fácil manutenção, escalabilidade e integração com sistemas externos .

---


## Tecnologias Utilizadas

- **Python 3.11+** – linguagem principal  
- **FastAPI** – framework para criação de APIs REST seguras e performáticas  
- **SQLAlchemy ORM** – mapeamento objeto-relacional  
- **JWT (JSON Web Token)** – autenticação e autorização  
- **SQLite / MySQL** – bancos de dados compatíveis  
- **Pydantic** – validação de dados e tipagem forte  
- **Uvicorn** – servidor ASGI para execução do backend  
- **React (Frontend)** – interface web do sistema (consome a API do LockSafe)  

---

## Estrutura do Projeto Geral
```
    LokSafe/
│
├── .vscode/                # Configurações do VSCode
├── Arduino/                # Códigos embarcados (ESP32 / sensores / travas)
├── Back/                   # Backend do sistema (FastAPI + SQLAlchemy)
├── Front/                  # Frontend do sistema (React + Vite)
├── Docusaurus/             # Documentação do projeto (Docusaurus)
├── uploads/                # Diretório comum para arquivos enviados
│
├── .gitignore              # Arquivo de controle do Git
├── Thumbs.db               # Cache do Windows (ignorar)
```

## Estrutura do Back-End do projeto
```
Back/
│
├── alembic/                # Migrações de banco de dados
│
├── api/                    # Rotas principais da API
│   ├── v1/                 # Versão 1 da API
│   └── __init__.py
│
├── configs/                # Configurações do sistema (DB e etc.)
│
├── models/                 # Modelos de dados (SQLAlchemy)
│
├── schemas/                # Schemas de validação (Pydantic)
│
├── static/                 # Arquivos estáticos (imagens, relatórios)
│
├── tests/                  # Testes automatizados (Pytest)
│
├── uploads/                # Arquivos enviados pelos usuários
│
├── utils/                  # Funções auxiliares (ex: autenticação, exportação)
│
├── alembic.ini             # Configuração do Alembic
├── main.py                 # Ponto de entrada da aplicação FastAPI
├── README                  # Instruções do backend
├── requirements.txt        # Dependências do backend
├── .gitignore

```

## Estrutura do Front-End do Projeto
```
Front/
│
├── public/                 # Imagens e arquivos públicos
│
├── src/                    # Código-fonte principal
│   ├── assets/             # Ícones, imagens e estilos
│   ├── components/         # Componentes reutilizáveis
│   ├── pages/              # Páginas da aplicação
│   ├── routes/             # Configuração das rotas (React Router)
│   ├── services/           # Comunicação com o backend (Axios)
│   ├── context/            # Contextos globais (ex: autenticação)
│   ├── App.jsx             # Componente raiz
│   ├── main.jsx            # Ponto de entrada
│   └── index.css           # Estilos globais
│
├── .gitignore
├── eslint.config.js
├── index.html              # HTML principal do projeto
├── package.json            # Dependências do front-end
├── README.md               # Instruções do front-end
├── vite.config.js          # Configurações do Vite
```

---

### principais rotas do Front-End

#  Tabela de Rotas do Sistema

Abaixo está a lista de todas as rotas do projeto, separadas por área (usuário e admin).

---

##  Rotas de Usuário

| Caminho | Descrição |
|--------|-----------|
| `/` | Tela de Login |
| `/cadastro/` | Cadastro de usuário |
| `/home` | Home do usuário (rota protegida) |
| `/home/categoria/:nomeFiltro` | Página filtrada por categoria |
| `/home/descricao/:itemId` | Descrição de item |
| `/home/solicitacao/` | Solicitação de equipamentos |
| `/home/historico` | Histórico do usuário |
| `/home/historico/confirmacao/conclusao` | Conclusão do histórico |
| `/home/equipamentos/descricao/formulario/conclusão` | Formulário enviado com sucesso |
| `/home/sobrenos` | Página Sobre Nós |

---

##  Rotas de Admin

| Caminho | Descrição |
|--------|-----------|
| `/admin/home/` | Home do admin |
| `/admin/solicitacao/` | Lista de solicitações |
| `/admin/solicitacaoIndividual/:id` | Solicitação específica |
| `/admin/solicitacao/visualizar/` | Visualização de lockers |
| `/admin/ReservaColaborador/` | Reserva de colaboradores |
| `/admin/InformacaoGeral/` | Informações gerais |
| `/admin/gerenciarEquipamentos/operacoes` | Gerenciar equipamentos |
| `/admin/gerenciarCategorias/operacoes` | Gerenciar categorias |
| `/admin/gerenciarEsp/operacoes/` | Gerenciar ESPs |
| `/admin/gerenciarArmarios/operacoes/` | Gerenciar armários |
| `/admin/gerenciarSalas/operacoes/` | Gerenciar salas |
| `admin/gerenciarTravas/operacoes/` | Gerenciar travas |

---

##  Filtros – Admin

| Caminho | Descrição |
|--------|-----------|
| `/admin/equipamentoAdmin/:equipamentoAdmin` | Filtro de equipamento admin |
| `/admin/equipamentoDescricao/:itemId` | Descrição de equipamento |
| `/admin/solicitacao/solicitacaoIndividual/:id` | Itens de uma solicitação |

---

##  CRUD – Cadastro (Admin)

| Caminho | Descrição |
|--------|-----------|
| `/admin/cadastrar/equipamento/` | Cadastrar equipamento |
| `/admin/cadastrar/sala/` | Cadastrar sala |
| `/admin/cadastrar/esp/` | Cadastrar ESP |
| `/admin/cadastrar/categoria/` | Cadastrar categoria |
| `/admin/cadastrar/armario/` | Cadastrar armário |
| `/admin/cadastrar/trava/` | Cadastrar trava |

---

##  CRUD – Listagem (Admin)

| Caminho | Descrição |
|--------|-----------|
| `/admin/gerenciarCategoria/verCategoria` | Ver categorias |
| `/admin/gerenciarLockers/verLockers` | Ver lockers |
| `/admin/gerenciarEsp/verEsp` | Ver ESP |
| `/admin/verColaboradores` | Ver colaboradores |
| `/admin/gerenciarSalas/verSalas` | Ver salas |
| `/admin/gerenciarTrava/verTravas` | Ver travas |
| `/admin/gerenciarLockers/verLockers` | Ver lockers (duplicado) |

---

##  CRUD – Atualização (Admin)

| Caminho | Descrição |
|--------|-----------|
| `/admin/home/gerenciarCategorias/verCategorias/atualizarCategorias/:id` | Atualizar categoria |
| `/admin/home/gerenciarArmarios/verArmarios/atualizarArmarios/:id` | Atualizar armário |
| `/admin/home/gerenciarCategorias/verEquipamentos/atualizarEquipamentos/:itemID` | Atualizar equipamento |
| `/admin/home/gerenciarCategorias/verEquipamentos/atualizarEquipamentos/:id` | Atualizar equipamento (duplicado) |
| `/admin/home/gereciarSalas/verSalas/atualizar/:id` | Atualizar sala |
| `/admin/home/gereciarEsp/verEsp/atualizar/:id` | Atualizar ESP |
| `/admin/home/gereciarEsp/verTrava/atualizar/:id` | Atualizar trava |

---

##  Erros

| Caminho | Descrição |
|--------|-----------|
| `/not-authorized` | Acesso negado |
| `*` | Tela de erro genérica |

---

##  Outros

| Caminho | Descrição |
|--------|-----------|
| `/admin/relato/` | Relatar problemas |



# Modelagem de dados da aplicação

## Modelo conceitual


![Modelo Conceitual](/img/ModeloConceitual.png)

## Modelo Logico

![Modelo Logico](/img/ModeloLogico.png)

---

##  Plano de Testes