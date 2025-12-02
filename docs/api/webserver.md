---
id: webserver
title: Web Servidor
sidebar_label: Web servidor
---
---
 ## ------------------------Servidor Web----------

 Este módulo fornece as rotas de controle da **trava física** do sistema, utilizada por dispositivos IoT (como ESP32/ESP8266) para abrir e fechar o armário remotamente.

 ```python
rota_servidor = APIRouter(prefix="/servidor", tags=["Servidor (Trava ESP)"])
URL_ALVO = "http://{IP_REDE_WIFI}:8000"
```

##  Abrir Trava Global

**Descrição:**  
Abre a trava se existir uma solicitação aprovada cuja data de retirada ou entrega seja hoje.

**URL:** `/servidor/trava/abrir`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "status": "OK",
  "mensagem": "Trava aberta — Solicitação #1 é válida para hoje.",
  "trava_aberta": true
}
```

##  Abrir Trava Global

**Descrição:**  
Fecha a trava global.

**URL:** `/servidor/trava/fechar`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "status": "OK",
  "mensagem": "Trava fechada",
  "trava_aberta": false
}
```


##  Status da Trava

**Descrição:**  
Retorna o estado atual da trava.

**URL:** `/servidor/trava/status`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "status": "OK",
  "trava_aberta": false
}
```

##  Definir Solicitação Atual

**Descrição:**  
Define qual solicitação o ESP deve seguir.

**URL:** `/servidor/trava/definir`  
**Método:** `POST`

**Authorization:** `Bearer <token>`

**Corpo da requisição:**
```json
{
    "solicitacao_id": 1
}
```

**Resposta esperada:**
```json
{
  "status": "OK",
  "mensagem": "Solicitação atual definida com sucesso (ID=1)",
  "solicitacao_id": 1,
  "usuario_id": 3,
  "status_solicitacao": "pendente"
}
```


##  Obter Solicitação Atual
**Descrição:**  
Retorna qual solicitação está ativa (usada pelo ESP8266).

**URL:** `/servidor/trava/ativa`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "status": "OK",
  "mensagem": "Solicitação ativa encontrada",
  "solicitacao_id": 1
}
```

##  Consultar Pinos por Solicitação
**Descrição:**  
Retorna os pinos das travas associados a uma solicitação.

**URL:** `/servidor/trava/pino/solicitacao/{solicitacao_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
  "status": "OK",
  "mensagem": "Pinos obtidos com sucesso",
  "trava_aberta": false,
  "pinos": [
    {
      "item_id": 4,
      "armario": "Armário A",
      "pino": 12
    }
  ]
}
```


##  Fechar Trava de uma Solicitação
**Descrição:**  
Fecha todas as travas ligadas a uma solicitação específica.

**URL:** `/servidor/trava/fechar/solicitacao/{solicitacao_id}`  
**Método:** `GET`

**Authorization:** `Bearer <token>`


**Resposta esperada:**
```json
{
"status": "OK",
  "mensagem": "Travas fechadas",
  "trava_aberta": false,
  "pinos": [
    {
      "item_id": 4,
      "armario": "Armário A",
      "pino": 12
    }
  ]
}
```