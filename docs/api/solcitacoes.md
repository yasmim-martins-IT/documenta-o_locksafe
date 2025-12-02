---
id: solicitacao
title: Rotas de Solicitações
sidebar_label: Solicitações
---
--- 
 ## ------------------------Solicitacao----------------------------
Gerencia o fluxo completo de **solicitações de itens**: criação, listagem, aprovação, atualização de status e finalização.


## Listar todas as solicitações

**Descrição:**  
Retorna todas as solicitações com informações detalhadas de itens, armários e salas.

**URL:** `/solicitacao/admin/`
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
    "destino": "Sala de Aula 12",
    "status": "pendente",
    "retirada": "2025-11-10T09:00:00",
    "entrega": "2025-11-10T11:00:00",
    "aprovada": false,
    "data_criacao": "2025-11-07T13:15:00",
    "itens": [
      {
        "item_id": 5,
        "nome": "Projetor Epson",
        "quantidade": 1,
        "armario_nome": "Armário Audiovisual",
        "sala_nome": "Lab 4",
        "sala_predio": "Bloco B"
      }
    ]
  }
]
}
```


## Listar solicitações de um usuário

**Descrição:**  
Lista todas as solicitações feitas pelo usuário autenticado.

**URL:** `/solicitacao/por-id-usuario/{usuario_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
{
    "id": 1,
    "usuario_id": 3,
    "destino": "Sala de Aula 12",
    "status": "pendente",
    "retirada": "2025-11-10T09:00:00",
    "entrega": "2025-11-10T11:00:00",
    "aprovada": false,
    "data_criacao": "2025-11-07T13:15:00",
    "itens": [
      {
        "item_id": 5,
        "nome": "Projetor Epson",
        "quantidade": 1,
        "armario_nome": "Armário Audiovisual",
        "sala_nome": "Lab 4",
        "sala_predio": "Bloco B"
      }
    ]
  }
}
```


## Filtrar por período

**Descrição:**  
Filtra as solicitações conforme o período:

**URL:** `/solicitacao/por-periodo/{filtro}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Filtros**
| filtro|Descrição |
|-------|------|--------------|------------|
| **hoje** | Solicitações criadas hoje |
| **essa-semana** | Solcitações da semana atual |
| **semana-passada** | Solicitações da semana anterior |
| **Esse-mes** | Solicitações do mês atual |


## Buscar por ID

**Descrição:**  
Retorna uma solicitação específica com seus itens detalhados..

**URL:** `/solicitacao/por-id/{solicitacao_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
{
    "id": 1,
    "usuario_id": 3,
    "destino": "Sala de Aula 12",
    "status": "pendente",
    "retirada": "2025-11-10T09:00:00",
    "entrega": "2025-11-10T11:00:00",
    "aprovada": false,
    "data_criacao": "2025-11-07T13:15:00",
    "itens": [
      {
        "item_id": 5,
        "nome": "Projetor Epson",
        "quantidade": 1,
        "armario_nome": "Armário Audiovisual",
        "sala_nome": "Lab 4",
        "sala_predio": "Bloco B"
      }
    ]
  }
}
```


## Buscar por Data

**Descrição:**  
Busca todas as solicitações criadas em uma data específica (`YYYY-MM-DD`).

**URL:** `/solicitacao/por-data/{data}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
{
    "id": 1,
    "usuario_id": 3,
    "destino": "Sala de Aula 12",
    "status": "pendente",
    "retirada": "2025-11-10T09:00:00",
    "entrega": "2025-11-10T11:00:00",
    "aprovada": false,
    "data_criacao": "2025-11-07T13:15:00",
    "itens": [
      {
        "item_id": 5,
        "nome": "Projetor Epson",
        "quantidade": 1,
        "armario_nome": "Armário Audiovisual",
        "sala_nome": "Lab 4",
        "sala_predio": "Bloco B"
      }
    ]
  }
}
```

##  Criar nova solicitação

**Descrição:**  
ria uma nova solicitação a partir dos itens selecionados no carrinho do usuário.

**URL:** `/solicitacao/criar`  
**Método:** `POST`

**Authorization:** `Bearer <token>`

**Corpo da Requisição:**
```json
{
  "destino": "Laboratório 2",
  "retirada": "2025-11-10T08:00:00",
  "entrega": "2025-11-10T10:00:00"
}
```

**Resposta esperada:**
```json
{
  "mensagem": "Solicitações criadas com sucesso!",
  "solicitacoes": [
    {
      "solicitacao_id": 10,
      "aprovada": false,
      "itens": [
        {"item_id": 5, "nome": "Projetor", "quantidade": 1}
      ]
    }
  ]
}
```


##  Atualizar status

**Descrição:**  
Atualiza o status de uma solicitação manualmente.

**URL:** `/solicitacao/admin/{solicitacao_id}`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "status": "atrasada" , 
}
```

##  Atualização automática de status

**Descrição:**  
Atualiza o status com base nas regras de negócio

**URL:** `/solicitacao/{solicitacao_id}/status`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`

**Regras de negócio:**
`pendente` →`retirado`

`retirado` (entrega vencida) → `atrasada`

`retirado` / `atrasada` → entregue (devolve item ao estoque)


##  Aprovar solicitação

**Descrição:**  
Aprova a solicitação e envia notificação ao usuário.

**URL:** `/solicitacao/admin/{solicitacao_id}/aprovar`  
**Método:** `PUT`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Resposta Esperada:**
```json
{
  "mensagem": "Solicitação aprovada com sucesso.",
  "solicitacao_id": 10
}
```

## Notificações pendentes

**Descrição:**  
Retorna solicitações que ainda aguardam aprovação.

**URL:** `/solicitacao/admin/notificacoes/pendentes`
**Método:** `GET`

**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


## Verificar atrasos

**Descrição:**  
Atualiza automaticamente solicitações atrasadas e envia notificações.

**URL:** `/solicitacao/verificar-atrasos`
**Método:** `GET`

**Authorization:** `Bearer <token>`


## Finalizar solicitação

**Descrição:**  
Marca a solicitação como entregue, gera um histórico e remove a solicitação do sistema..

**URL:** `/solicitacao/finalizar/{solicitacao_id}`
**Método:** `POST`

**Authorization:** `Bearer <token>`





