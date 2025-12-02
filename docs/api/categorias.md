---
id: categorias
title: Rotas de Categorias
sidebar_label: Categorias
---
---
 ## ------------------------Categorias-------------------------------------
 
Essas rotas permitem o **gerenciamento de categorias de itens**.  

 
##  Listar Todas as Categorias

**Descrição:**  
Retorna todas as categorias cadastradas no sistema.

**URL:** `/categoria/`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
    {
        "id": 1,
        "nome_categoria": "Ferramentas"
    },
    {
        "id": 2,
        "nome_categoria": "Equipamentos"
    }
}
```

##  Buscar Categoria por ID

**Descrição:**  
Retorna todas as categorias cadastradas no sistema.

**URL:** `/categoria/por-id/{categoria_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
    "id": 3,
    "nome_categoria": "Eletrônicos"
}
```


##  Buscar Categoria por Nome

**Descrição:**  
Busca uma categoria pelo nome.

**URL:** `/categoria/por-nome/{categoria_nome}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
    "id": 5,
    "nome_categoria": "Limpeza"
}
```

##  Criar Nova Categoria

**Descrição:**  
Cria uma nova categoria no sistema.

**URL:** `/categoria/admin/`  
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "nome_categoria": "Informática"
}
```

**Resposta esperada:**
```json
{
    "id": 6,
    "nome_categoria": "Informática"
}
```

## Atualizar Categoria

**Descrição:**  
Atualiza o nome de uma categoria existente.

**URL:** `/categoria/admin/{categoria_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "nome_categoria": "Materiais Elétricos"
}
```

**Resposta esperada:**
```json
{
    "id": 2,
    "nome_categoria": "Materiais Elétricos"
}
```


## Deletar Categoria
**Descrição:**  
Remove uma categoria existente do sistema.

**URL:** `/categoria/admin/{categoria_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
     "detail": "Categoria deletada com sucesso!"
}
```

