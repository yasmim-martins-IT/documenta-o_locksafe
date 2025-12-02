---
id: admin
title: Rotas de Administração
sidebar_label: Admin
---
---
  ## ------------------------Admin--------------------------------------
  As rotas a seguir são **restritas a administradores** e permitem o gerenciamento de notificações e solicitações de usuários no sistema **Lokasafe**.

  
##  Listar Notificações Pendentes

**Descrição:**  
Lista todas as notificações de login que ainda não foram aprovadas..

**URL:** `/admin/notificacoes-pendentes`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
    {
    "id": 1,
    "tipo": "login_nao_aprovado",
    "lida": false,
    "usuario_id": 5
  },
  {
    "id": 2,
    "tipo": "login_nao_aprovado",
    "lida": false,
    "usuario_id": 7
  }
}
```
##  Aprovar Login de Usuário

**Descrição:**  
Aprova o login de um usuário associado a uma notificação pendente.

**URL:** `/admin/aprovar-login/{notificacao_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
     "msg": "Login do usuário usuario@email.com aprovado com sucesso."
}
```

##  Aprovar Solicitação

**Descrição:**  
Aprova manualmente uma solicitação que ainda está pendente..

**URL:** `/admin/aprovar-login/{notificacao_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
    "message": "Solicitação aprovada com sucesso.",
    "solicitacao_id": 3,
    "aprovada": true
}
```
##  Notificações de Solicitações Pendentes

**Descrição:**  
Retorna um resumo das solicitações ainda não aprovadas..

**URL:** `/admin/admin/notificacoes/pendentes`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
    "tem_notificacoes": true,
    "mensagem": "Existem 2 solicitações pendentes!",
    "solicitacoes_pendentes": [
        {
        "id": 1,
        "usuario_id": 4,
        "data_criacao": "2025-11-07T08:15:00",
        "retirada": "2025-11-08T10:00:00",
        "status": "pendente"
        }
  ]
}
```

**Resposta esperada (sem notificações):**
```json
{
   "tem_notificacoes": false,
    "mensagem": "Nenhuma solicitação pendente."
}
```
