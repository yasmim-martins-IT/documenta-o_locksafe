---
id: esp
title: Rotas das ESPs
sidebar_label: ESP
---

---
## ------------------------ESPs--------------------------------------
As rotas de **ESP** permite o gerenciamento de dispositivos ESP32 no sistema.  


##  Listar Todas as ESPs

**Descrição:**  
Retorna uma lista de todas as ESPs cadastradas no sistema.  

**URL:** `/esp/admin/`  
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
    [
        {
            "id": 1,
            "nome": "ESP_LAB_01"
        },
        {
            "id": 2,
            "nome": "ESP_LAB_02"
        }
    ]

}
```
##  Buscar ESP por ID
**Descrição:**  
Retorna os detalhes de uma ESP específica a partir do ID.

**URL:** `/esp/admin/por-id/{esp_id}`
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
  "id": 1,
  "nome": "ESP_LAB_01"
}
```

##  Buscar ESP por Nome
**Descrição:**  
Busca uma ESP pelo nome exato.

**URL:** `/esp/admin/por-nome/{esp_nome}`
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
  "id": 2,
  "nome": "ESP_LAB_02"
}
```

##  Criar Nova ESP

**Descrição:**  
Cria uma nova ESP no sistema.

**URL:** `/esp/admin/criar`
**Método:** `POST`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
 "nome": "ESP_LAB_03"
}
```

**Resposta esperada:**
```json
{
  "mensagem": "ESP criada com sucesso",
  "esp": {
    "id": 3,
    "nome": "ESP_LAB_03"
  }
}
```

## Atualizar ESP
**Descrição:**  
Atualiza os dados de uma ESP existente.

**URL:** `/esp/admin/{esp_id}`  
**Método:** `PUT`


**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
    "nome": "ESP_ATUALIZADA"
}
```


**Resposta esperada:**
```json
{
  "mensagem": "ESP atualizada com sucesso",
  "esp": {
    "id": 1,
    "nome": "ESP_ATUALIZADA"
  }
}
```

## Deletar ESP
**Descrição:**  
Remove uma ESP do sistema.

**URL:**  `/esp/admin/{esp_id}`  
**Método:** `DELETE`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
  "mensagem": "ESP deletada com sucesso"
}
```

