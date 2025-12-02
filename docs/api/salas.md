---
id: salas
title: Rotas das Salas
sidebar_label: Salas
---
---
 ## ------------------------Salas--------------------------------------
 
Essas rotas permitem o **gerenciamento de salas** (criação, listagem, atualização e exclusão).

##  Criar Nova Sala

**Descrição:**  
Cria uma nova sala no sistema.

**URL:** `/salas/admin/`  
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
    "nome": "Laboratório 01",
    "predio": "Bloco B"
}
```

**Resposta esperada:**
```json
{
  "mensagem": "Sala criada com sucesso",
  "sala": {
    "id": 1,
    "nome": "Laboratório 01",
    "predio": "Bloco B"
  }
}
```

##  Listar Todas as Salas

**Descrição:**  
Cria uma nova categoria no sistema.

**URL:** `/salas/`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
    [
        {
            "id": 1,
            "nome": "Laboratório 01",
             "predio": "Bloco B"
        },
        {
            "id": 2,
            "nome": "Sala 202",
            "predio": "Prédio Central"
        }
    ]
}
```

##  Buscar Sala por Nome

**Descrição:**  
Busca uma sala específica pelo seu nome.

**URL:** `/salas/por-nome/{nome}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "id": 3,
  "nome": "Sala 101",
  "predio": "Bloco A"
}
```

##  Buscar Sala por ID

**Descrição:**  
Busca uma sala específica pelo seu ID.

**URL:** `/salas/{sala_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "id": 2,
  "nome": "Laboratório de Informática",
  "predio": "Bloco C"
}
```

##  Atualizar Sala

**Descrição:**  
Atualiza os dados de uma sala existente.

**URL:** `/salas/admin/{sala_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "nome": "Sala 102",
  "capacidade": 30
}
```

**Resposta esperada:**
```json
{
  "mensagem": "Sala atualizada com sucesso",
  "sala": {
    "id": 2,
    "nome": "Sala 102",
    "predio": "Bloco C",
    "capacidade": 30
  }
}
```

## Deletar Sala
**Descrição:**  
Remove uma sala existente do sistema.

**URL:** `/salas/admin/{sala_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
     "detail": "Sala deletada com sucesso!"
}
```

