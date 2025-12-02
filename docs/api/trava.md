---
id: trava
title: Rotas de Trava
sidebar_label: Trava
---

---

## ------------------------Trava--------------------------------------

A API de **Travas** gerencia as travas eletrônicas vinculadas aos armários.

## Criar nova trava

**Descrição:**  
Cria uma nova trava associada a um armário existente.

**URL:** `/trava/admin/`  
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**

```json
{
  "nome": "Trava Laboratório 1",
  "pino": 15,
  "armario_id": 2
}
```

**Resposta esperada:**

```json
{
  "mensagem": "Trava criada com sucesso",
  "trava": {
    "id": 1,
    "nome": "Trava Laboratório 1",
    "pino": 15,
    "armario_id": 2
  }
}
```

## Listar todas as travas

**Descrição:**  
Retorna todas as travas cadastradas, incluindo o armário vinculado.

**URL:** `/trava/`
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Resposta esperada:**

```json
{
[
  {
    "id": 1,
    "nome": "Trava Laboratório 1",
    "pino": 15,
    "armario": {
      "id": 2,
      "nome_armario": "Armário Principal"
    }
  },
  {
    "id": 2,
    "nome": "Trava Maker",
    "pino": 12,
    "armario": {
      "id": 3,
      "nome_armario": "Armário de Ferramentas"
    }
  }
]

}
```



## Buscar trava por ID
**Descrição:**  
Busca uma trava específica a partir do seu ID.

**URL:**  `/trava/{trava_id}` 
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Resposta esperada:**

```json
{
  "id": 1,
  "nome": "Trava Laboratório 1",
  "pino": 15,
  "armario": {
    "id": 2,
    "nome_armario": "Armário Principal"
  }
}
```


## Atualizar trava

**Descrição:**  
AAtualiza os dados de uma trava existente.


**URL:** `/trava/admin/{trava_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "nome": "Trava Atualizada",
  "pino": 18,
  "armario_id": 3
}
```

**Resposta esperada:**
```json
{
  "mensagem": "Trava atualizada com sucesso",
  "trava": {
    "id": 1,
    "nome": "Trava Atualizada",
    "pino": 18,
    "armario_id": 3
  }
}
```


## Deletar Sala
**Descrição:**  
Remove uma trava do sistema pelo ID.

**URL:**  `/trava/admin/{trava_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
    "mensagem": "Trava deletada com sucesso"
}
```

