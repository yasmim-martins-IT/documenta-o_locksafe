---
id: auth
title: Rotas de autentificação e registro
sidebar_label: Autentificação
---
 ---
  ## ------------------------AUTH--------------------------------------
        
    Esta seção descreve os endpoints responsáveis pelo **registro, login, autenticação, aprovação e notificações de usuários** no sistema **Loksafe**.

   

## Registro do Usuário

**Descrição:**  
Registra um novo usuário no sistema. O usuário ficará **aguardando aprovação do administrador** antes de poder acessar.

**URL:** `/auth/registro`  
**Método:** `POST`

**Corpo da Requisição:**
```json
{
  "edv": 12345678,
  "senha": "senha123",
  "aprovado": false,
  "admin": false
}
```
**Resposta esperada:**
```json
{
    "mensagem": "Usuário registrado com sucesso. Aguardando aprovação do administrador.",
    "usuario_id": 4
}
```

## Login do Usuario
**Descrição:**  
Realiza o login do usuário e retorna um token JWT.

**URL:** `/auth/login`  
**Método:** `POST`

**Corpo da Requisição:**
```json
{
  "edv": 12345678,
  "senha": "senha123",
}
```
**Resposta esperada:**
```json
{
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMTExMTExMTEiLCJhZG1pbiI6dHJ1ZSwiYXByb3ZhZG8iOnRydWUsImV4cCI6MTc2MjUyMzcwMn0.Uh7IRHihqqEw2kf6r_M4PmZXgT281YJVtz9HgQGGWxQ",
    "token_type": "bearer",
    "admin": true,
    "aprovado": true,
    "usuario_id": 1
}
```



## Ver o Perfil do Usuario logado
**Descrição:**  
Retorna as informações do usuário autenticado.

**URL:** `/auth/perfil`  
**Método:** `GET`
**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
  "edv": 12345678,
  "admin": false,
  "aprovado": true
}
```


## Listar Usuários Pendentes de Aprovação (Admin)
**Descrição:**  
Lista todos os usuários aguardando aprovação do administrador.

**URL:** `/auth/admin/usuarios-pendentes`  
**Método:** `GET`
**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Resposta esperada:**
```json
{
   "id": 2,
    "edv": 654321,
    "aprovado": false,
    "admin": false
}
```

##  Aprovar ou Rejeitar o Usuario (Admin)
**Descrição:**  
Lista todos os usuários aguardando aprovação do administrador.

**URL:** `/auth/admin/aprovar-usuario/{usuario_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Corpo da Requisição:**
```json
{
  "aprovado": true,
  "admin": false
}
```


**Resposta esperada:**
```json
{
    "mensagem": "Usuário atualizado com sucesso",
  "aprovado": true,
  "admin": false
}
```

##  Listar Notificações do Usuario
**Descrição:**  
Lista todas as notificações do usuário logado.


**URL:** `/auth/notificacoes`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
       "id": 5,
    "mensagem": "Sua conta foi aprovada. Agora você pode acessar o sistema.",
    "tipo": "aprovacao",
    "lida": false,
    "data_criacao": "2025-11-06T10:00:00"
}
```


##  Listar Notificações do Usuario
**Descrição:**  
Marcar Notificação Como Lida.


**URL:** `/auth/notificacoes/{notificacao_id}/ler`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
       "mensagem": "Notificação marcada como lida"
}
```

##  Aprovar Login de Usuário (Admin)
**Descrição:**  
Aprova o login de um usuário e marca a notificação como lida..

**URL:** `auth/admin/aprovar-login/{notificacao_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
    "msg": "Login do usuário usuario@empresa.com aprovado com sucesso."
}
```

##  Aprovar Solicitação (Admin)
**Descrição:**  
Aprova uma solicitação de uso pendente feita por um usuário.

**URL:** `auth/admin/aprovar-solicitacao/{solicitacao_id}`  
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
   "message": "Solicitação aprovada com sucesso.",
  "solicitacao_id": 12,
  "aprovada": true
}
```


##  Verificar Solicitações Pendentes (Admin)
**Descrição:**  
Aprova uma solicitação de uso pendente feita por um usuário.

**URL:** `auth/admin/notificacoes/pendentes`  
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada (com pendencias):**
```json
{
   "tem_notificacoes": true,
  "mensagem": "Existem 3 solicitações pendentes!",
  "solicitacoes_pendentes": [
    {
      "id": 7,
      "usuario_id": 2,
      "data_criacao": "2025-11-05T14:32:00",
      "retirada": "2025-11-06T08:00:00",
      "status": "PENDENTE"
    }
  ]
}
```

**Resposta esperada (sem pendencias):**
```json
{
  "tem_notificacoes": false,
  "mensagem": "Nenhuma solicitação pendente."
}
```