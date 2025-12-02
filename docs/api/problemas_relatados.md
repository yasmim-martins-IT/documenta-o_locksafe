---
id: problemas_relatados
title: Rotas dos Problemas relatados
sidebar_label: Problemas Relatados
---
---
## ------------------------Problemas Relatados-------------------------
Rota responsável por **gerenciar os problemas relatados** pelos usuários em relação aos itens cadastrados no sistema.

##  Criar problema relatado

**Descrição:**  
Cria um novo registro de problema associado a um item.

**URL:** `/problemas/`
**Método:** `POST`

**Authorization:** `Bearer <token>`


**Corpo da Requisição:**
```json
{
  "item_id": 12,
  "descricao": "O item está danificado e não liga corretamente."

}
```

**Resposta esperada:**
```json
{
 "id": 5,
  "usuario_id": 3,
  "item_id": 12,
  "descricao": "O item está danificado e não liga corretamente.",
  "criado_em": "2025-11-07T14:32:45",
  "item": {
    "id": 12,
    "nome": "Furadeira Bosch"
  }
}
```

##  Listar Todas as ESPs

**Descrição:**  
Lista todos os problemas relatados por todos os usuários.

**URL:** `/problemas/`  
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
[
  {
    "id": 1,
    "usuario_id": 4,
    "item_id": 7,
    "descricao": "O botão de ligar está solto.",
    "criado_em": "2025-10-30T09:21:00"
  },
  {
    "id": 2,
    "usuario_id": 5,
    "item_id": 3,
    "descricao": "A tela está trincada.",
    "criado_em": "2025-10-31T10:10:00"
  }
]

}
```

##  Buscar ESP por ID
**Descrição:**  
Busca um problema específico pelo seu ID.

**URL:** `/problemas/{problema_id}`
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
 "id": 1,
  "usuario_id": 4,
  "item_id": 7,
  "descricao": "O botão de ligar está solto.",
  "criado_em": "2025-10-30T09:21:00"
}
```


##  Buscar ESP por Item
**Descrição:**  
Retorna o problema associado a um determinado item.

**URL:** `/problemas/{item_id}`
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "id": 4,
  "usuario_id": 2,
  "item_id": 5,
  "descricao": "O cabo de energia está quebrado."
}
```


## Atualizar descrição do problema
**Descrição:**  
Atualiza os dados de uma ESP existente.

**URL:** `/problemas/{problema_id}`  
**Método:** `PUT`


**Authorization:** `Bearer <token>`

**Corpo da Requisição:**
```json
{
  "descricao": "O item apresenta mau contato e não liga mais."
}
```


**Resposta esperada:**
```json
{
  "id": 4,
  "usuario_id": 2,
  "item_id": 5,
  "descricao": "O item apresenta mau contato e não liga mais."
}
```
