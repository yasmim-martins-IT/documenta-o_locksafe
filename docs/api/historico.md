---
id: historico
title: Rotas de Historico
sidebar_label: Historico
---
## ------------------------Historico---------------------------
A API de **Histórico** registra e gerencia os eventos de empréstimo e devolução de itens no sistema.  


##   Listar todos os históricos 

**Descrição:**  
Retorna todos os registros de histórico existentes.

**URL:** `/historico/admin/` 
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
[
  {
    "id": 1,
    "usuario_id": 3,
    "item_id": 5,
    "armario_id": 2,
    "retirada": "2025-11-07T08:30:00",
    "entrega": "2025-11-07T10:00:00",
    "status": "entregue"
  }
]
}
```
##   Buscar histórico por ID

**Descrição:**  
Retorna os dados de um histórico específico.

**URL:** `/historico/admin/por-id/{historico_id}` 
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
 "id": 5,
  "usuario_id": 3,
  "item_id": 8,
  "armario_id": 1,
  "retirada": "2025-11-06T14:00:00",
  "entrega": "2025-11-06T15:00:00",
  "status": "pendente"
}
```

##   Buscar histórico por usuário

**Descrição:**  
Retorna todos os históricos de empréstimos de um usuário específico.

**URL:** `/historico/por-usuario/{usuario_id}` 
**Método:** `GET`

**Authorization:** `Bearer <token>`



**Resposta esperada:**
```json
{
[
  {
    "id": 10,
    "usuario_id": 5,
    "item_id": 2,
    "armario_id": 1,
    "retirada": "2025-11-05T09:00:00",
    "entrega": "2025-11-05T11:00:00",
    "status": "entregue"
  }
]
}
```

##  Criar novo histórico

**Descrição:**  
Cria um novo registro de histórico.

**URL:** `/historico/criar`
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "usuario_id": 3,
  "item_id": 5,
  "armario_id": 2,
  "retirada": "2025-11-07T09:00:00",
  "entrega": "2025-11-07T11:00:00",
  "status": "retirado"
}
```

**Resposta esperada:**
```json
{
  "id": 11,
  "usuario_id": 3,
  "item_id": 5,
  "armario_id": 2,
  "retirada": "2025-11-07T09:00:00",
  "entrega": "2025-11-07T11:00:00",
  "status": "retirado"
}
```


## Atualizar histórico
**Descrição:**  
Atualiza os dados de um histórico existente.

**URL:** `/historico/admin/{historico_id}`  
**Método:** `PUT`


**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Corpo da Requisição:**
```json
{
  "retirada": "2025-11-08T08:00:00",
  "entrega": "2025-11-08T10:00:00",
  "status": "entregue"
}
```


**Resposta esperada:**
```json
{
"id": 11,
  "usuario_id": 3,
  "item_id": 5,
  "armario_id": 2,
  "retirada": "2025-11-08T08:00:00",
  "entrega": "2025-11-08T10:00:00",
  "status": "entregue"
}
```

## Deletar histórico
**Descrição:**  
Remove um histórico do banco de dados.

**URL:**  `/historico/admin/{historico_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
  "msg": "Historico deletada com sucesso"
}
```
