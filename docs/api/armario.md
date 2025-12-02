---
id: armario
title: Rotas de Armarios
sidebar_label: Armarios
---
---
  ## ------------------------Armarios--------------------------------------
A API de **Armário** gerencia os armários físicos vinculados às salas e ESPs. 

 
##  Listar todos os armários

**Descrição:**  
Retorna todos os armários cadastrados, incluindo as informações de sala e ESP vinculadas.

**URL:** `/armario/listar`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
  {
    "id": 1,
    "nome_armario": "Armário 01",
    "referencia": "Referência A",
    "sala": {
      "id": 2,
      "nome": "Sala de Robótica"
    },
    "esp": {
      "id": 1,
      "nome": "ESP_Robótica"
    }
  }
}
```

 
##  Buscar armário por ID

**Descrição:**  
Retorna os detalhes de um armário específico a partir do ID.

**URL:** `/armario/por-Id/{armario_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
  "id": 1,
  "nome_armario": "Armário 01",
  "referencia": "Referência A",
  "sala": {
    "id": 2,
    "nome": "Sala de Robótica"
  },
  "esp": {
    "id": 1,
    "nome": "ESP_Robótica"
  }
}
```

 
##  Buscar armário por nome

**Descrição:**  
Retorna o armário com o nome informado.

**URL:** `/armario/por-nome/{armario_nome}`    
**Método:** `GET`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
  "id": 2,
  "nome_armario": "Armário 02",
  "referencia": "Corredor B",
  "sala": {
    "id": 3,
    "nome": "Sala Maker"
  },
  "esp": {
    "id": 2,
    "nome": "ESP_Maker"
  }
}
```

##   Criar novo armário

**Descrição:**  
Cria um novo armário vinculado a uma sala e a uma ESP existente.


**URL:**  `/armario/criar` 
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
    "nome_armario": "Armário 03",
    "referencia": "Laboratório 1",
    "sala_id": 1,
    "esp_id": 2
}
```

**Resposta esperada:**
```json
{
    "id": 3,
    "nome_armario": "Armário 03",
    "referencia": "Laboratório 1",
    "sala_id": 1,
    "esp_id": 2
}
```

## Atualizar armário


**Descrição:**  
Atualiza os dados de um armário existente.


**URL:** `/armario/{armario_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "nome_armario": "Armário Atualizado",
  "referencia": "Corredor C"
}
```

**Resposta esperada:**
```json
{
  "id": 1,
  "nome_armario": "Armário Atualizado",
  "referencia": "Corredor C",
  "sala_id": 2,
  "esp_id": 1
}
```

##  Deletar armário

**Descrição:**  
Remove um armário do sistema.

**URL:** `/armario/{armario_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
  "msg": "Armário deletado com sucesso"
}
```



