---
id: item
title: Rotas dos Item
sidebar_label: Item
---

## ------------------------Item--------------------------------------
Gerencia todos os **itens**, suas **categorias**, **imagens**, e o **carrinho** de solicitações dos usuários.  


##  Listar Todos os itens

**Descrição:**  
Retorna uma lista de todos os itens cadastrados no sistema.  

**URL:** `/item/`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
  "id": 1,
  "nome": "Furadeira",
  "quantidade": 10,
  "status": "disponivel",
  "peso": 1.5,
  "dimensao": "15x10",
  "fotos": ["furadeira1.jpg", "furadeira2.jpg"],
  "is_ativo": true,
  "numero_ativo": "ATV-0001",
  "valor": 1250.00,
  "armario_id": 1,
  "categoria_id": 2,
  "descricao": "Furadeira sem fio para uso geral.",
  "precisa_aprovacao": false,
  "categoria": {
    "id": 2,
    "nome_categoria": "Ferramentas"
  },
  "armario": {
    "id": 1,
    "nome_armario": "Armário Maker"
  }
}
```

##  Buscar item por ID

**Descrição:**  
Busca uma Item específico pelo seu ID.

**URL:** `/item/por-id/{item_id}}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "id": 1,
  "nome": "Furadeira Bosch",
  "categoria": { "nome_categoria": "Ferramenta" },
  "armario": { "nome": "Armário Azul" }
}
```

##  Buscar item por nome

**Descrição:**  
Busca uma Item específico pelo seu nome.

**URL:** `/item/por-nome/{item_nome}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "id": 1,
  "nome": "Furadeira Bosch",
  "categoria": { "nome_categoria": "Ferramenta" },
  "armario": { "nome": "Armário Azul" }
}
```


##  Criar Novo item

**Descrição:**  
Cria umu novo item no sistema.

**URL:** `/salas/admin/`  
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


Esses campos devem ser enviados no corpo da requisição como **`multipart/form-data`**, pois o endpoint aceita **arquivos de imagem** (`fotos`).

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|--------------|------------|
| **nome** | `string` | ✅ | Nome do item |
| **quantidade** | `int` | ❌ *(default=0)* | Quantidade em estoque |
| **status_item** | `enum` | ❌ *(default=disponivel)* | Status do item (`disponivel`, `emprestado`, etc.) |
| **peso** | `float` | ❌ | Peso em kg |
| **dimensao** | `string` | ✅ | Dimensões do item |
| **is_ativo** | `bool` | ❌ | Se o item é um ativo |
| **numero_ativo** | `string` | ❌ | Código do ativo (exigido se `is_ativo=True`) |
| **valor** | `string` | ❌ *(default="0.00")* | Valor monetário do item |
| **armario_id** | `int` | ✅ | ID do armário onde o item está armazenado |
| **categoria_id** | `int` | ✅ | ID da categoria associada |
| **fotos** | `list[UploadFile]` | ❌ | Máximo de **4 fotos** (arquivos JPG/PNG) |
| **precisa_aprovacao** | `bool` | ❌ | Se o item precisa de aprovação antes de uso |
| **descricao** | `string` | ✅ | Descrição detalhada do item |

---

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



##  Atualizar Item

**Descrição:**  
Atualiza os dados de um item existente.

**URL:** `/item/admin/{item_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "nome": "Furadeira Bosch Pro",
  "quantidade": 10,
  "valor": 1250.00
}
```

**Resposta esperada:**
```json
{
  "mensagem": "Sala atualizada com sucesso",
  "item": {
    "id": 2,
  "nome": "Furadeira Bosch Pro",
  "quantidade": 10,
  "valor": 1250.00
  }
}
```


## Deletar Item
**Descrição:**  
Remove um item existente do sistema.

**URL:** `/item/admin/{item_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
 "mensagem": "Item deletado com sucesso!"
}
```

##  Aprovar item como ativo

**Descrição:**  
Define o item como ativo ou não

**URL:** `/item/admin/{item_id}/aprovar-ativo`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "is_ativo":true
}
```

**Resposta esperada:**
```json
{
  "mensagem": "O item 'Furadeira Bosch' foi aprovado como ativo.",
  "item": { "id": 1, "is_ativo": true }
}
```


##  Adicionar item ao carrinho

**Descrição:**  
Adiciona novo item ao carrinho

**URL:** `/item/carrinho/adicionar`  
**Método:** `POST`

**Authorization:** `Bearer <token>`


**Corpo da Requisição:**
```json
{
    "item_id": 1,
    "quantidade": 10
}
```

**Resposta esperada:**
```json
{
  "mensagem": "Item adicionado ao carrinho!" 
}
```

##  Ver carrinho

**Descrição:**  
Mostra todos os itens que estão no carrinho.

**URL:** `/item/carrinho`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
  "carrinho_id": 3,
  "itens": [
    {
      "item_carrinho_id": 7,
      "item_id": 1,
      "nome": "Furadeira Bosch",
      "quantidade": 2,
      "selecionado": true,
      "descricao": "Furadeira 220V"
    }
  ]
}
```


##  Criar novo carrinho

**Descrição:**  
cria um novo carrinho ao sistema.

**URL:** `/item/carrinho/criar`  
**Método:** `POST`

**Authorization:** `Bearer <token>`


**Corpo da Requisição:**
```json
{
  "itens": [
    { "item_id": 1, "quantidade": 2, "selecionado": true },
    { "item_id": 3, "quantidade": 1, "selecionado": false }
  ]
}
```
**Resposta esperada:**
```json
{
  "mensagem": "Carrinho criado com sucesso" 
}
```


## Selecionar / desselecionar item

**Descrição:**  
Alterna o estado de seleção de um item no carrinho.

**URL:** `/item/carrinho/selecionar/{item_carrinho_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`


**Corpo da Requisição:**
| Campo | Tipo | Obrigatório | Descrição |
|-------|------|--------------|------------|
| **destino** | `string` | ✅ | Lugar aonde vai o item |
| **retirada** | `datetime` | ✅ *(default = now)* | Data de retirada do item |
| **entrega** | `datetime` | ✅ *(default=now)* | Data de devolução do item |

**Resposta esperada:**
```json
{
   "mensagem": "Solicitação criada com sucesso ",
}
```


## Deletar Item do carrinho
**Descrição:**  
Remove um item do carrinho.

**URL:** `/item/carrinho/remover/{item_carrinho_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
 "mensagem": "Item removido com sucesso"
}
```

##  Criar novo carrinho

**Descrição:**  
Transforma os itens selecionados em uma solicitação.

**URL:** `/item/carrinho/finalizar`  
**Método:** `POST`

**Authorization:** `Bearer <token>`


**Corpo da Requisição:**
```json
{
  "itens": [
    { "item_id": 1, "quantidade": 2, "selecionado": true },
    { "item_id": 3, "quantidade": 1, "selecionado": false }
  ]
}
```
**Resposta esperada:**
```json
{
  "mensagem": "Carrinho criado com sucesso" 
}
```
